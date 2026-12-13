// SPDX-License-Identifier: Apache-2.0
import {
  SourceSealSimulator,
  DEFAULT_POLICY,
  pureCircuits,
  randomBytes32,
  toHex,
  type Policy,
} from '../simulator.ts';
import { newAttestor, attestorCommitment, reportOf, type Attestor } from '../attestor.ts';

/** A compliant 2-8 C series (sampled hourly) with 0.20% defects. */
export const GOOD = () => reportOf([4, 4.5, 5, 5.2, 4.8, 4.1, 3.9, 4.4, 5.5, 6, 5.1, 4.7], 60, 20);
/** One sample at 9.5 C, hourly sampling: 60 out-of-range minutes > 30 allowed. */
export const ONE_HOT_HOUR = () => reportOf([4, 4, 9.5, 4, 4, 4, 4, 4, 4, 4, 4, 4], 60, 20);
/** One sample at 9.5 C with 30-minute sampling: exactly 30 minutes, on the limit. */
export const ONE_HOT_HALF_HOUR = () => reportOf([4, 4, 9.5, 4, 4, 4, 4, 4, 4, 4, 4, 4], 30, 20);
/** Frozen vaccine (-1 C) for two samples. */
export const FROZEN = () => reportOf([4, -1, -1, 4, 4, 4, 4, 4, 4, 4, 4, 4], 60, 20);
/** Temperature fine, 4.00% defects. */
export const DEFECTIVE = () => reportOf(Array(12).fill(5), 60, 400);

export type World = {
  sim: SourceSealSimulator;
  regSk: Uint8Array;
  lab: Attestor;
  rogueLab: Attestor;
  sk: Record<'acme' | 'beta' | 'rogue', Uint8Array>;
};

/**
 * Regulator deploys; approves two suppliers (acme, beta) and one attestor (lab).
 * rogue is a supplier that was never audited; rogueLab is an attestor that was never accredited;
 * impostor holds a random "regulator" key.
 */
export async function setup(policy: Policy = DEFAULT_POLICY, overrides = {}): Promise<World> {
  const regSk = randomBytes32();
  const sim = await SourceSealSimulator.deploy(regSk, policy, overrides);
  const sk = { acme: randomBytes32(), beta: randomBytes32(), rogue: randomBytes32() };
  for (const [name, key] of Object.entries(sk)) sim.addActor(name, { supplierSecretKey: key });
  sim.addActor('impostor', { regulatorSecretKey: randomBytes32() });
  sim.addActor('buyer');
  const lab = newAttestor('Accredited Lab');
  const rogueLab = newAttestor('Unaccredited Lab');
  await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.acme));
  await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.beta));
  await sim.approveAttestor('regulator', attestorCommitment(lab));
  return { sim, regSk, lab, rogueLab, sk };
}

/**
 * Walk the ENTIRE public contract state (every cell, map key/value, array element and Merkle root)
 * and return all byte atoms as one hex string. Used to prove secrets never reach the public ledger.
 */
export function dumpPublicState(sim: SourceSealSimulator): string {
  const out: string[] = [];
  const aligned = (a: { value: Uint8Array[] } | undefined) => a?.value.forEach((v) => out.push(toHex(v)));
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const walk = (v: any): void => {
    if (!v) return;
    switch (v.type()) {
      case 'cell':
        aligned(v.asCell());
        break;
      case 'map': {
        const m = v.asMap();
        for (const k of m.keys()) {
          aligned(k);
          walk(m.get(k));
        }
        break;
      }
      case 'array':
        v.asArray().forEach(walk);
        break;
      case 'boundedMerkleTree':
        aligned(v.asBoundedMerkleTree().root());
        break;
    }
  };
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const s = sim.state as any;
  walk(s.state ?? s);
  return out.join('|');
}

/** Hex without the trailing zero bytes the ledger trims from atoms. */
export const trimmedHex = (b: Uint8Array): string => toHex(b).replace(/(00)+$/, '');
