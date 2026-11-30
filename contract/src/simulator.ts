// SPDX-License-Identifier: Apache-2.0
//
// SourceSealSimulator: drives the *compiled* SourceSeal contract through
// @midnight-ntwrk/compact-runtime with no network. Each actor (regulator,
// suppliers, buyers) keeps its own private state; all share one public ledger,
// exactly like Midnight's dual-ledger model.

import {
  createCircuitContext,
  createConstructorContext,
  sampleContractAddress,
  type StateValue,
  type ChargedState,
} from '@midnight-ntwrk/compact-runtime';
import {
  Contract,
  ledger,
  pureCircuits,
  type Ledger,
  type QaReport,
} from './managed/sourceseal/contract/index.js';
import { witnesses, toHex, type SourceSealPrivateState } from './witnesses.ts';

export { pureCircuits, toHex };
export type { Ledger, QaReport, SourceSealPrivateState };

const COIN_PK = '0'.repeat(64);

export const randomBytes32 = (): Uint8Array => crypto.getRandomValues(new Uint8Array(32));

/** Batch ids are human-readable strings (e.g. "LOT-2026-0001") padded into Bytes<32>. */
export const batchIdOf = (label: string): Uint8Array => {
  const raw = new TextEncoder().encode(label);
  if (raw.length > 32) throw new Error('batch label must be at most 32 bytes');
  const out = new Uint8Array(32);
  out.set(raw);
  return out;
};

export type Actor = { name: string; privateState: SourceSealPrivateState };

export class SourceSealSimulator {
  readonly contract: Contract<SourceSealPrivateState>;
  readonly address = sampleContractAddress();
  state!: StateValue | ChargedState;
  readonly actors = new Map<string, Actor>();

  private constructor(w: typeof witnesses) {
    this.contract = new Contract<SourceSealPrivateState>(w);
  }

  /**
   * Deploy a fresh contract. `witnessOverrides` lets tests play a MALICIOUS
   * client that feeds forged private inputs into the circuits.
   */
  static async deploy(
    regulatorSecretKey: Uint8Array,
    maxExcursionMinutes: bigint,
    maxDefectBps: bigint,
    witnessOverrides: Partial<typeof witnesses> = {},
  ): Promise<SourceSealSimulator> {
    const sim = new SourceSealSimulator({ ...witnesses, ...witnessOverrides });
    const regulator: Actor = { name: 'regulator', privateState: { regulatorSecretKey, batches: {} } };
    const result = await sim.contract.initialState(
      createConstructorContext(regulator.privateState, COIN_PK),
      maxExcursionMinutes,
      maxDefectBps,
    );
    sim.state = result.currentContractState.data;
    sim.actors.set(regulator.name, { ...regulator, privateState: result.currentPrivateState });
    return sim;
  }

  get ledger(): Ledger {
    return ledger(this.state);
  }

  addActor(name: string, privateState: SourceSealPrivateState): Actor {
    const actor = { name, privateState };
    this.actors.set(name, actor);
    return actor;
  }

  actor(name: string): Actor {
    const a = this.actors.get(name);
    if (!a) throw new Error(`unknown actor ${name}`);
    return a;
  }

  /** Give a supplier a private QA report for a batch (never touches the ledger). */
  recordBatch(supplier: string, batchId: Uint8Array, report: QaReport, salt = randomBytes32()): void {
    const a = this.actor(supplier);
    a.privateState = {
      ...a.privateState,
      batches: { ...a.privateState.batches, [toHex(batchId)]: { report, salt } },
    };
  }

  private async call<R>(
    who: string,
    circuitId: string,
    run: (ctx: ReturnType<typeof createCircuitContext<SourceSealPrivateState>>) => Promise<{
      result: R;
      context: ReturnType<typeof createCircuitContext<SourceSealPrivateState>>;
    }>,
  ): Promise<R> {
    const actor = this.actor(who);
    const ctx = createCircuitContext<SourceSealPrivateState>({
      circuitId,
      contractAddress: this.address,
      coinPublicKeyOrZswapState: COIN_PK,
      contractState: this.state,
      privateState: actor.privateState,
    });
    const { result, context } = await run(ctx);
    // Commit the new public state and the actor's (possibly updated) private state.
    this.state = context.callContext.currentQueryContext.state;
    if (context.callContext.currentPrivateState) actor.privateState = context.callContext.currentPrivateState;
    return result;
  }

  approveSupplier(who: string, commitment: Uint8Array) {
    return this.call(who, 'approveSupplier', (c) => this.contract.impureCircuits.approveSupplier(c, commitment));
  }
  updatePolicy(who: string, maxExcursion: bigint, maxDefect: bigint) {
    return this.call(who, 'updatePolicy', (c) => this.contract.impureCircuits.updatePolicy(c, maxExcursion, maxDefect));
  }
  recallBatch(who: string, batchId: Uint8Array) {
    return this.call(who, 'recallBatch', (c) => this.contract.impureCircuits.recallBatch(c, batchId));
  }
  certifyBatch(who: string, batchId: Uint8Array) {
    return this.call(who, 'certifyBatch', (c) => this.contract.impureCircuits.certifyBatch(c, batchId));
  }
  discloseBatchReport(who: string, batchId: Uint8Array) {
    return this.call(who, 'discloseBatchReport', (c) => this.contract.impureCircuits.discloseBatchReport(c, batchId));
  }
  isCertified(who: string, batchId: Uint8Array): Promise<boolean> {
    return this.call(who, 'isCertified', (c) => this.contract.impureCircuits.isCertified(c, batchId));
  }
}
