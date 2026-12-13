// SPDX-License-Identifier: Apache-2.0
// Midnight Preview rejects a deploy whose verifier keys exceed the per-block write budget
// ("Transaction would exhaust the block limits": 11 keys ≈ 64% of the 50 KB bytes_written limit).
// We therefore deploy the CORE circuits first and add the remaining verifier keys afterwards with
// small maintenance transactions (VerifierKeyInsert), signed by the deployer's maintenance authority.
import { ContractState } from '@midnight-ntwrk/compact-runtime';
import { Contract } from '../src/managed/sourceseal/contract/index.js';

export const CORE_CIRCUITS = ['approveSupplier', 'approveAttestor', 'certifyBatch', 'isCertified'] as const;
export const LATER_CIRCUITS = ['discloseBatchReport', 'recallBatch', 'updatePolicy', 'rotateSupplierSet', 'rotateAttestorSet', 'proposeRegulator', 'acceptRegulator'] as const;

export class CoreContract<PS> extends (Contract as any)<PS> {
  constructor(witnesses: any) {
    super(witnesses);
    const all = (this as any).provableCircuits;
    (this as any).provableCircuits = Object.fromEntries(CORE_CIRCUITS.map((c) => [c, all[c]]));
  }
  async initialState(ctx: any, ...args: any[]) {
    const r = await (super.initialState as any)(ctx, ...args);
    const full = r.currentContractState;
    const core = new ContractState();
    core.data = full.data;
    for (const c of CORE_CIRCUITS) core.setOperation(c, full.operation(c)!);
    return { ...r, currentContractState: core };
  }
}
