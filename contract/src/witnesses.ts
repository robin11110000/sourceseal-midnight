// SPDX-License-Identifier: Apache-2.0
//
// Off-chain witness implementations for SourceSeal v2.
// Everything in SourceSealPrivateState stays on the user's machine; the contract only ever sees
// values that a circuit explicitly disclose()s.

import type { WitnessContext } from '@midnight-ntwrk/compact-runtime';
import type { Ledger, Witnesses } from './managed/sourceseal/contract/index.js';
import type { LotRecord } from './attestor.ts';

export type SourceSealPrivateState = {
  readonly regulatorSecretKey?: Uint8Array;
  /** Only set while a regulator is proposing its successor. */
  readonly newRegulatorSecretKey?: Uint8Array;
  readonly supplierSecretKey?: Uint8Array;
  /** Attested lot records keyed by hex lot hash. */
  readonly lots: Record<string, LotRecord>;
};

export const toHex = (bytes: Uint8Array): string =>
  Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');

const requireKey = (key: Uint8Array | undefined, role: string): Uint8Array => {
  if (!key) throw new Error(`SourceSeal witness: no ${role} secret key in private state`);
  return key;
};

const requireLot = (ps: SourceSealPrivateState, lotHash: Uint8Array): LotRecord => {
  const record = ps.lots[toHex(lotHash)];
  if (!record) throw new Error(`SourceSeal witness: no attested report for lot ${toHex(lotHash)}`);
  return record;
};

type Ctx = WitnessContext<Ledger, SourceSealPrivateState>;
type SupplierPath = ReturnType<Ledger['approvedSuppliers']['pathForLeaf']>;
type AttestorPath = ReturnType<Ledger['approvedAttestors']['pathForLeaf']>;

export const witnesses: Witnesses<SourceSealPrivateState> = {
  regulatorSecretKey: ({ privateState }: Ctx) => [privateState, requireKey(privateState.regulatorSecretKey, 'regulator')],

  newRegulatorSecretKey: ({ privateState }: Ctx) => [
    privateState,
    requireKey(privateState.newRegulatorSecretKey, 'successor regulator'),
  ],

  supplierSecretKey: ({ privateState }: Ctx) => [privateState, requireKey(privateState.supplierSecretKey, 'supplier')],

  // Paths are computed locally from the public trees; the leaf index (which supplier / attestor)
  // never leaves this machine.
  supplierMembershipPath: ({ privateState, ledger }: Ctx, commitment: Uint8Array): [SourceSealPrivateState, SupplierPath] => {
    const path = ledger.approvedSuppliers.findPathForLeaf(commitment);
    if (!path) throw new Error('SourceSeal witness: supplier commitment is not in the approved tree');
    return [privateState, path];
  },

  attestorMembershipPath: ({ privateState, ledger }: Ctx, commitment: Uint8Array): [SourceSealPrivateState, AttestorPath] => {
    const path = ledger.approvedAttestors.findPathForLeaf(commitment);
    if (!path) throw new Error('SourceSeal witness: attestor key is not in the approved tree');
    return [privateState, path];
  },

  lotReport: ({ privateState }: Ctx, lot: Uint8Array) => [privateState, requireLot(privateState, lot).report],
  lotSalt: ({ privateState }: Ctx, lot: Uint8Array) => [privateState, requireLot(privateState, lot).salt],
  lotValidUntil: ({ privateState }: Ctx, lot: Uint8Array) => [privateState, requireLot(privateState, lot).validUntil],
  lotAttestorKey: ({ privateState }: Ctx, lot: Uint8Array) => [privateState, requireLot(privateState, lot).attestorKey],
  lotAttestorSignature: ({ privateState }: Ctx, lot: Uint8Array) => [privateState, requireLot(privateState, lot).signature],
};
