// SPDX-License-Identifier: Apache-2.0
//
// Attestor: the off-chain side of a cold-chain data logger or QA lab.
//
// An attestor holds a P-256 (secp256r1) key, the curve used by common hardware secure elements
// in data loggers. For each lot it signs attestationDigest(lotHash, supplierCommitment, validUntil, report).
// The SourceSeal circuit verifies that ECDSA signature IN ZERO KNOWLEDGE (secp256r1EcdsaVerify), so the
// chain learns neither the signature, the attestor, the supplier nor the readings, only that an approved
// attestor vouched for a compliant report bound to this exact lot and supplier.

import { p256 } from '@noble/curves/nist.js';
import type { Secp256r1Point } from '@midnight-ntwrk/compact-runtime';
import { pureCircuits, type QaReport } from './managed/sourceseal/contract/index.js';

export type EcdsaSignature = { r: bigint; s: bigint };

export type Attestor = {
  readonly name: string;
  readonly secretKey: Uint8Array;
  readonly publicKey: Secp256r1Point;
};

/** Everything a supplier keeps privately for one lot. */
export type LotRecord = {
  report: QaReport;
  salt: Uint8Array;
  validUntil: bigint;
  attestorKey: Secp256r1Point;
  signature: EcdsaSignature;
};

export const randomBytes32 = (): Uint8Array => crypto.getRandomValues(new Uint8Array(32));

export const pointOf = (secretKey: Uint8Array): Secp256r1Point => {
  const { x, y } = p256.Point.fromBytes(p256.getPublicKey(secretKey, false)).toAffine();
  return { x, y, identity: false };
};

export const newAttestor = (name: string, secretKey: Uint8Array = p256.utils.randomSecretKey()): Attestor => ({
  name,
  secretKey,
  publicKey: pointOf(secretKey),
});

/** Commitment of the attestor key, as stored in the approvedAttestors tree. */
export const attestorCommitment = (a: Pick<Attestor, 'publicKey'>): Uint8Array =>
  pureCircuits.attestorCommitment(a.publicKey);

/** Raw ECDSA P-256 over a 32-byte digest (no extra pre-hash: the digest already is a hash). */
export const signDigest = (secretKey: Uint8Array, digest: Uint8Array): EcdsaSignature => {
  const sig = p256.Signature.fromBytes(p256.sign(digest, secretKey, { prehash: false }));
  return { r: sig.r, s: sig.s };
};

/** Fixed-width 32-byte lot reference (e.g. "GTIN 09506000134352 LOT A1"). */
export const batchRefOf = (label: string): Uint8Array => {
  const raw = new TextEncoder().encode(label);
  if (raw.length > 32) throw new Error('lot reference must be at most 32 bytes');
  const out = new Uint8Array(32);
  out.set(raw);
  return out;
};

/** Temperature encoding used on-chain: deci-degrees Celsius with a +500 offset. */
export const encodeTemp = (celsius: number): bigint => {
  const v = Math.round(celsius * 10) + 500;
  if (v < 0 || v > 0xffff) throw new Error(`temperature ${celsius} C is out of range`);
  return BigInt(v);
};
export const decodeTemp = (raw: bigint): number => (Number(raw) - 500) / 10;

export const reportOf = (celsius: number[], intervalMinutes: number, defectBps: number): QaReport => {
  if (celsius.length !== 12) throw new Error('a report needs exactly 12 temperature samples');
  return { readings: celsius.map(encodeTemp), intervalMinutes: BigInt(intervalMinutes), defectBps: BigInt(defectBps) };
};

/**
 * The attestor signs a report for a given lot and supplier. The supplier hands the attestor its public
 * supplierCommitment (never its secret key); the signature is bound to that commitment, so another
 * supplier cannot reuse it.
 */
export const attestLot = (
  attestor: Attestor,
  supplierCommitment: Uint8Array,
  batchRef: Uint8Array,
  report: QaReport,
  validUntil: bigint,
): LotRecord => {
  const lotHash = pureCircuits.lotHashOf(batchRef);
  const digest = pureCircuits.attestationDigest(lotHash, supplierCommitment, validUntil, report);
  return {
    report,
    salt: randomBytes32(),
    validUntil,
    attestorKey: attestor.publicKey,
    signature: signDigest(attestor.secretKey, digest),
  };
};
