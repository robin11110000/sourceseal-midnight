// SPDX-License-Identifier: Apache-2.0
//
// Off-chain witness implementations for SourceSeal.
// Everything in SourceSealPrivateState stays on the user's machine; the
// contract only ever sees values that a circuit explicitly disclose()s.

import type { WitnessContext } from '@midnight-ntwrk/compact-runtime';
import type { Ledger, QaReport, Witnesses } from './managed/sourceseal/contract/index.js';

export type BatchRecord = {
  report: QaReport;
  salt: Uint8Array;
};

export type SourceSealPrivateState = {
  readonly regulatorSecretKey?: Uint8Array;
  readonly supplierSecretKey?: Uint8Array;
  /** Private QA reports keyed by hex batch id. */
  readonly batches: Record<string, BatchRecord>;
};

export const toHex = (bytes: Uint8Array): string =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

const requireKey = (key: Uint8Array | undefined, role: string): Uint8Array => {
  if (!key) throw new Error(`SourceSeal witness: no ${role} secret key in private state`);
  return key;
};

const requireBatch = (ps: SourceSealPrivateState, batchId: Uint8Array): BatchRecord => {
  const record = ps.batches[toHex(batchId)];
  if (!record) throw new Error(`SourceSeal witness: no private QA report for batch ${toHex(batchId)}`);
  return record;
};

type Ctx = WitnessContext<Ledger, SourceSealPrivateState>;

export const witnesses: Witnesses<SourceSealPrivateState> = {
  regulatorSecretKey: ({ privateState }: Ctx): [SourceSealPrivateState, Uint8Array] => [
    privateState,
    requireKey(privateState.regulatorSecretKey, 'regulator'),
  ],

  supplierSecretKey: ({ privateState }: Ctx): [SourceSealPrivateState, Uint8Array] => [
    privateState,
    requireKey(privateState.supplierSecretKey, 'supplier'),
  ],

  // The Merkle path is computed locally from the public tree; the leaf index
  // (i.e. which supplier we are) never leaves this machine.
  supplierMembershipPath: ({ privateState, ledger }: Ctx, commitment: Uint8Array): [SourceSealPrivateState, ReturnType<Ledger['approvedSuppliers']['pathForLeaf']>] => {
    const path = ledger.approvedSuppliers.findPathForLeaf(commitment);
    if (!path) throw new Error('SourceSeal witness: supplier commitment is not in the approved tree');
    return [privateState, path];
  },

  batchQaReport: ({ privateState }: Ctx, batchId: Uint8Array): [SourceSealPrivateState, QaReport] => [
    privateState,
    requireBatch(privateState, batchId).report,
  ],

  batchSalt: ({ privateState }: Ctx, batchId: Uint8Array): [SourceSealPrivateState, Uint8Array] => [
    privateState,
    requireBatch(privateState, batchId).salt,
  ],
};
