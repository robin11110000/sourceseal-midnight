// SPDX-License-Identifier: Apache-2.0
//
// SourceSealSimulator: drives the *compiled* SourceSeal contract through @midnight-ntwrk/compact-runtime
// with no network. Each actor keeps its own private state; all share one public ledger, exactly like
// Midnight's dual-ledger model. `now` is the simulated block time (unix seconds) used by blockTimeLt.

import {
  createCircuitContext,
  createConstructorContext,
  sampleContractAddress,
  type StateValue,
  type ChargedState,
} from '@midnight-ntwrk/compact-runtime';
import { Contract, ledger, pureCircuits, type Ledger, type QaReport } from './managed/sourceseal/contract/index.js';
import { witnesses, toHex, type SourceSealPrivateState } from './witnesses.ts';
import { attestLot, batchRefOf, randomBytes32, type Attestor, type LotRecord } from './attestor.ts';

export { pureCircuits, toHex, batchRefOf, randomBytes32 };
export type { Ledger, QaReport, SourceSealPrivateState, LotRecord };

const COIN_PK = '0'.repeat(64);

export type Policy = {
  maxExcursionMinutes: bigint;
  maxDefectBps: bigint;
  minTempDeci: bigint;
  maxTempDeci: bigint;
  minSuppliers: bigint;
};

/** 2-8 C vaccine cold chain, at most 30 min out of range, at most 0.50% defects, anonymity set of 2. */
export const DEFAULT_POLICY: Policy = {
  maxExcursionMinutes: 30n,
  maxDefectBps: 50n,
  minTempDeci: 520n,
  maxTempDeci: 580n,
  minSuppliers: 2n,
};

export type Actor = { name: string; privateState: SourceSealPrivateState };

type Ctx = ReturnType<typeof createCircuitContext<SourceSealPrivateState>>;

export class SourceSealSimulator {
  readonly contract: Contract<SourceSealPrivateState>;
  readonly address = sampleContractAddress();
  state!: StateValue | ChargedState;
  readonly actors = new Map<string, Actor>();
  /** Simulated block time in unix seconds. */
  now = Math.floor(Date.now() / 1000);

  private constructor(w: typeof witnesses) {
    this.contract = new Contract<SourceSealPrivateState>(w);
  }

  /** Deploy a fresh contract. `witnessOverrides` lets tests play a MALICIOUS client. */
  static async deploy(
    regulatorSecretKey: Uint8Array,
    policy: Policy = DEFAULT_POLICY,
    witnessOverrides: Partial<typeof witnesses> = {},
  ): Promise<SourceSealSimulator> {
    const sim = new SourceSealSimulator({ ...witnesses, ...witnessOverrides });
    const regulator: Actor = { name: 'regulator', privateState: { regulatorSecretKey, lots: {} } };
    const result = await sim.contract.initialState(
      createConstructorContext(regulator.privateState, COIN_PK),
      policy.maxExcursionMinutes,
      policy.maxDefectBps,
      policy.minTempDeci,
      policy.maxTempDeci,
      policy.minSuppliers,
    );
    sim.state = result.currentContractState.data;
    sim.actors.set(regulator.name, { ...regulator, privateState: result.currentPrivateState });
    return sim;
  }

  get ledger(): Ledger {
    return ledger(this.state);
  }

  addActor(name: string, privateState: Partial<SourceSealPrivateState> = {}): Actor {
    const actor = { name, privateState: { lots: {}, ...privateState } };
    this.actors.set(name, actor);
    return actor;
  }

  actor(name: string): Actor {
    const a = this.actors.get(name);
    if (!a) throw new Error(`unknown actor ${name}`);
    return a;
  }

  updatePrivate(name: string, patch: Partial<SourceSealPrivateState>): void {
    const a = this.actor(name);
    a.privateState = { ...a.privateState, ...patch };
  }

  /** Store an attested lot record in a supplier's private state (never touches the ledger). */
  storeLot(supplier: string, batchRef: Uint8Array, record: LotRecord): void {
    const a = this.actor(supplier);
    const key = toHex(pureCircuits.lotHashOf(batchRef));
    a.privateState = { ...a.privateState, lots: { ...a.privateState.lots, [key]: record } };
  }

  /** Convenience: `attestor` signs `report` for `supplier`'s lot, and the supplier stores it. */
  attest(attestor: Attestor, supplier: string, batchRef: Uint8Array, report: QaReport, validUntil?: bigint): LotRecord {
    const sk = this.actor(supplier).privateState.supplierSecretKey;
    if (!sk) throw new Error(`${supplier} has no supplier key`);
    const record = attestLot(
      attestor,
      pureCircuits.supplierCommitment(sk),
      batchRef,
      report,
      validUntil ?? BigInt(this.now + 30 * 24 * 3600),
    );
    this.storeLot(supplier, batchRef, record);
    return record;
  }

  private async call<R>(
    who: string,
    circuitId: string,
    run: (ctx: Ctx) => Promise<{ result: R; context: Ctx }>,
  ): Promise<R> {
    const actor = this.actor(who);
    const ctx = createCircuitContext<SourceSealPrivateState>({
      circuitId,
      contractAddress: this.address,
      coinPublicKeyOrZswapState: COIN_PK,
      contractState: this.state,
      privateState: actor.privateState,
      time: this.now,
    });
    const { result, context } = await run(ctx);
    this.state = context.callContext.currentQueryContext.state;
    if (context.callContext.currentPrivateState) actor.privateState = context.callContext.currentPrivateState;
    return result;
  }

  private get c() {
    return this.contract.impureCircuits;
  }

  approveSupplier(who: string, commitment: Uint8Array) {
    return this.call(who, 'approveSupplier', (x) => this.c.approveSupplier(x, commitment));
  }
  approveAttestor(who: string, commitment: Uint8Array) {
    return this.call(who, 'approveAttestor', (x) => this.c.approveAttestor(x, commitment));
  }
  updatePolicy(who: string, p: Policy) {
    return this.call(who, 'updatePolicy', (x) =>
      this.c.updatePolicy(x, p.maxExcursionMinutes, p.maxDefectBps, p.minTempDeci, p.maxTempDeci, p.minSuppliers),
    );
  }
  rotateSupplierSet(who: string, invalidatePast: boolean) {
    return this.call(who, 'rotateSupplierSet', (x) => this.c.rotateSupplierSet(x, invalidatePast));
  }
  rotateAttestorSet(who: string, invalidatePast: boolean) {
    return this.call(who, 'rotateAttestorSet', (x) => this.c.rotateAttestorSet(x, invalidatePast));
  }
  proposeRegulator(who: string) {
    return this.call(who, 'proposeRegulator', (x) => this.c.proposeRegulator(x));
  }
  acceptRegulator(who: string) {
    return this.call(who, 'acceptRegulator', (x) => this.c.acceptRegulator(x));
  }
  recallBatch(who: string, batchRef: Uint8Array) {
    return this.call(who, 'recallBatch', (x) => this.c.recallBatch(x, batchRef));
  }
  certifyBatch(who: string, batchRef: Uint8Array) {
    return this.call(who, 'certifyBatch', (x) => this.c.certifyBatch(x, batchRef));
  }
  discloseBatchReport(who: string, batchRef: Uint8Array) {
    return this.call(who, 'discloseBatchReport', (x) => this.c.discloseBatchReport(x, batchRef));
  }
  isCertified(who: string, batchRef: Uint8Array): Promise<boolean> {
    return this.call(who, 'isCertified', (x) => this.c.isCertified(x, batchRef));
  }
}
