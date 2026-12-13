// SPDX-License-Identifier: Apache-2.0
//
// SourceSeal v2 contract tests. Every test executes the COMPILED Compact circuits
// (src/managed/sourceseal/contract/index.js) through @midnight-ntwrk/compact-runtime.

import { describe, it, expect, beforeEach } from 'vitest';
import { DEFAULT_POLICY, pureCircuits, randomBytes32, toHex, batchRefOf } from '../simulator.ts';
import { witnesses } from '../witnesses.ts';
import { attestLot, attestorCommitment, newAttestor, reportOf, signDigest } from '../attestor.ts';
import {
  setup,
  dumpPublicState,
  trimmedHex,
  GOOD,
  ONE_HOT_HOUR,
  ONE_HOT_HALF_HOUR,
  FROZEN,
  DEFECTIVE,
  type World,
} from './helpers.ts';

const lotHash = (ref: Uint8Array) => pureCircuits.lotHashOf(ref);
const DAY = 24 * 3600;

// ---------------------------------------------------------------------------------------------
describe('deployment, policy and access control', () => {
  it('stores the regulator key hash, policy, epoch and counters', async () => {
    const { sim, regSk } = await setup();
    const l = sim.ledger;
    expect(toHex(l.regulator)).toBe(toHex(pureCircuits.regulatorPublicKey(regSk)));
    expect([l.maxExcursionMinutes, l.maxDefectBps, l.minTempDeci, l.maxTempDeci, l.minSuppliers]).toEqual([
      30n, 50n, 520n, 580n, 2n,
    ]);
    expect([l.policyVersion, l.epoch, l.minAcceptedEpoch]).toEqual([1n, 1n, 1n]);
    expect([l.supplierCount, l.attestorCount, l.certifiedCount]).toEqual([2n, 1n, 0n]);
  });

  it('every regulator-only circuit rejects an impostor', async () => {
    const { sim } = await setup();
    const err = /not the regulator/;
    await expect(sim.approveSupplier('impostor', randomBytes32())).rejects.toThrow(err);
    await expect(sim.approveAttestor('impostor', randomBytes32())).rejects.toThrow(err);
    await expect(sim.updatePolicy('impostor', DEFAULT_POLICY)).rejects.toThrow(err);
    await expect(sim.rotateSupplierSet('impostor', true)).rejects.toThrow(err);
    await expect(sim.rotateAttestorSet('impostor', true)).rejects.toThrow(err);
    await expect(sim.recallBatch('impostor', batchRefOf('X'))).rejects.toThrow(err);
    await expect(sim.proposeRegulator('impostor')).rejects.toThrow(err);
  });

  it('a supplier cannot act as regulator either', async () => {
    const { sim } = await setup();
    await expect(sim.approveSupplier('acme', randomBytes32())).rejects.toThrow(/no regulator secret key/);
  });

  it('policy updates bump the version; an empty temperature band is refused', async () => {
    const { sim } = await setup();
    await sim.updatePolicy('regulator', { ...DEFAULT_POLICY, maxExcursionMinutes: 60n });
    expect(sim.ledger.policyVersion).toBe(2n);
    expect(sim.ledger.maxExcursionMinutes).toBe(60n);
    await expect(
      sim.updatePolicy('regulator', { ...DEFAULT_POLICY, minTempDeci: 600n, maxTempDeci: 500n }),
    ).rejects.toThrow(/temperature band is empty/);
  });
});

// ---------------------------------------------------------------------------------------------
describe('certification: happy path and policy', () => {
  let w: World;
  beforeEach(async () => { w = await setup(); });

  it('approved supplier + accredited attestor + compliant series => buyer verifies by lot reference', async () => {
    const ref = batchRefOf('GTIN 09506000134352 LOT A1');
    w.sim.attest(w.lab, 'acme', ref, GOOD());
    await w.sim.certifyBatch('acme', ref);
    expect(await w.sim.isCertified('buyer', ref)).toBe(true);
    const cert = w.sim.ledger.certificates.lookup(lotHash(ref));
    expect(cert.policyVersion).toBe(1n);
    expect(cert.epoch).toBe(1n);
    expect(w.sim.ledger.certifiedCount).toBe(1n);
  });

  it('a lot that was never certified does not verify', async () => {
    expect(await w.sim.isCertified('buyer', batchRefOf('NEVER'))).toBe(false);
  });

  it('excursion minutes are computed in-circuit: 1 hot hourly sample = 60 min > 30 => rejected', async () => {
    const ref = batchRefOf('LOT-HOT');
    w.sim.attest(w.lab, 'acme', ref, ONE_HOT_HOUR());
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/excursion exceeds policy/);
  });

  it('boundary: 1 hot sample at 30-min sampling = exactly 30 min => accepted', async () => {
    const ref = batchRefOf('LOT-EDGE');
    w.sim.attest(w.lab, 'acme', ref, ONE_HOT_HALF_HOUR());
    await w.sim.certifyBatch('acme', ref);
    expect(await w.sim.isCertified('buyer', ref)).toBe(true);
  });

  it('freezing counts as an excursion too (below the band)', async () => {
    const ref = batchRefOf('LOT-FROZEN');
    w.sim.attest(w.lab, 'acme', ref, FROZEN());
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/excursion exceeds policy/);
  });

  it('defect rate over the limit is rejected', async () => {
    const ref = batchRefOf('LOT-DEFECT');
    w.sim.attest(w.lab, 'acme', ref, DEFECTIVE());
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/defect rate exceeds policy/);
  });

  it('a failing lot passes after the regulator relaxes the policy, and records the new version', async () => {
    const ref = batchRefOf('LOT-RELAX');
    w.sim.attest(w.lab, 'acme', ref, ONE_HOT_HOUR());
    await w.sim.updatePolicy('regulator', { ...DEFAULT_POLICY, maxExcursionMinutes: 60n });
    await w.sim.certifyBatch('acme', ref);
    expect(w.sim.ledger.certificates.lookup(lotHash(ref)).policyVersion).toBe(2n);
  });

  it('a lot cannot be certified twice', async () => {
    const ref = batchRefOf('LOT-TWICE');
    w.sim.attest(w.lab, 'acme', ref, GOOD());
    await w.sim.certifyBatch('acme', ref);
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/already certified/);
  });

  it('an unaudited supplier (honest client) cannot even build a membership proof', async () => {
    const ref = batchRefOf('LOT-ROGUE');
    w.sim.attest(w.lab, 'rogue', ref, GOOD());
    await expect(w.sim.certifyBatch('rogue', ref)).rejects.toThrow(/not in the approved tree/);
  });
});

// ---------------------------------------------------------------------------------------------
describe('anonymity set', () => {
  it('certification is refused while fewer than minSuppliers are approved', async () => {
    const sim = (await setup()).sim;
    await sim.updatePolicy('regulator', { ...DEFAULT_POLICY, minSuppliers: 3n });
    const lab = newAttestor('lab2');
    await sim.approveAttestor('regulator', attestorCommitment(lab));
    const ref = batchRefOf('LOT-SMALLSET');
    sim.attest(lab, 'acme', ref, GOOD());
    await expect(sim.certifyBatch('acme', ref)).rejects.toThrow(/too small to hide anyone/);
    // a third audited supplier joins: now acme is one of three
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sim.actor('rogue').privateState.supplierSecretKey!));
    await sim.certifyBatch('acme', ref);
    expect(await sim.isCertified('buyer', ref)).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------
describe('hardware attestation (ECDSA P-256 verified inside the circuit)', () => {
  let w: World;
  beforeEach(async () => { w = await setup(); });

  it('a report signed by an UNaccredited attestor is rejected', async () => {
    const ref = batchRefOf('LOT-UNACCREDITED');
    w.sim.attest(w.rogueLab, 'acme', ref, GOOD());
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/attestor key is not in the approved tree/);
  });

  it('...even when a malicious client forges the attestor Merkle path', async () => {
    const forged = await setup(DEFAULT_POLICY, {
      attestorMembershipPath: (ctx, _cm) => {
        // real path of the accredited lab, but the leaf is swapped for the rogue key
        const real = ctx.ledger.approvedAttestors.findPathForLeaf(attestorCommitment(lab))!;
        return [ctx.privateState, { ...real, leaf: attestorCommitment(rogue) }];
      },
    } as Partial<typeof witnesses>);
    const lab = forged.lab;
    const rogue = forged.rogueLab;
    const ref = batchRefOf('LOT-FORGED-APATH');
    forged.sim.attest(rogue, 'acme', ref, GOOD());
    await expect(forged.sim.certifyBatch('acme', ref)).rejects.toThrow(/attestor is not approved/);
  });

  it('a supplier that edits a reading after signing is rejected (tampered report)', async () => {
    const ref = batchRefOf('LOT-TAMPER');
    const rec = w.sim.attest(w.lab, 'acme', ref, ONE_HOT_HOUR());
    const cooled = { ...rec.report, readings: rec.report.readings.map(() => 540n) };
    w.sim.storeLot('acme', ref, { ...rec, report: cooled });
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/signature is invalid/);
  });

  it('a supplier that understates its defect rate after signing is rejected', async () => {
    const ref = batchRefOf('LOT-TAMPER-D');
    const rec = w.sim.attest(w.lab, 'acme', ref, DEFECTIVE());
    w.sim.storeLot('acme', ref, { ...rec, report: { ...rec.report, defectBps: 1n } });
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/signature is invalid/);
  });

  it('extending the validity window after signing is rejected', async () => {
    const ref = batchRefOf('LOT-TAMPER-V');
    const rec = w.sim.attest(w.lab, 'acme', ref, GOOD());
    w.sim.storeLot('acme', ref, { ...rec, validUntil: rec.validUntil + 365n * BigInt(DAY) });
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/signature is invalid/);
  });

  it('ANTI-SQUATTING: another approved supplier cannot use an attestation issued for acme', async () => {
    const ref = batchRefOf('LOT-ACME-SQUAT');
    const rec = w.sim.attest(w.lab, 'acme', ref, GOOD());
    w.sim.storeLot('beta', ref, rec); // beta steals acme's signed record and races to certify first
    await expect(w.sim.certifyBatch('beta', ref)).rejects.toThrow(/signature is invalid/);
    await w.sim.certifyBatch('acme', ref); // the real producer is unaffected
    expect(await w.sim.isCertified('buyer', ref)).toBe(true);
  });

  it('an attestation for one lot cannot be replayed for another lot', async () => {
    const a = batchRefOf('LOT-A');
    const b = batchRefOf('LOT-B');
    const rec = w.sim.attest(w.lab, 'acme', a, GOOD());
    w.sim.storeLot('acme', b, rec);
    await expect(w.sim.certifyBatch('acme', b)).rejects.toThrow(/signature is invalid/);
  });

  it('a random (forged) signature is rejected', async () => {
    const ref = batchRefOf('LOT-FORGED-SIG');
    const rec = w.sim.attest(w.lab, 'acme', ref, GOOD());
    const junk = signDigest(newAttestor('x').secretKey, randomBytes32());
    w.sim.storeLot('acme', ref, { ...rec, signature: junk });
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/signature is invalid/);
  });

  it('presenting the lab key with a signature from a different key is rejected', async () => {
    const ref = batchRefOf('LOT-WRONG-KEY');
    const other = newAttestor('other');
    const sk = w.sim.actor('acme').privateState.supplierSecretKey!;
    const recByOther = attestLot(other, pureCircuits.supplierCommitment(sk), ref, GOOD(), BigInt(w.sim.now + DAY));
    w.sim.storeLot('acme', ref, { ...recByOther, attestorKey: w.lab.publicKey });
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/signature is invalid/);
  });
});

// ---------------------------------------------------------------------------------------------
describe('expiry (block time)', () => {
  it('an already-expired attestation cannot be used', async () => {
    const { sim, lab } = await setup();
    const ref = batchRefOf('LOT-STALE');
    sim.attest(lab, 'acme', ref, GOOD(), BigInt(sim.now - 1));
    await expect(sim.certifyBatch('acme', ref)).rejects.toThrow(/attestation has expired/);
  });

  it('a certificate stops verifying once its validity window has passed', async () => {
    const { sim, lab } = await setup();
    const ref = batchRefOf('LOT-SHELF');
    sim.attest(lab, 'acme', ref, GOOD(), BigInt(sim.now + 7 * DAY));
    await sim.certifyBatch('acme', ref);
    expect(await sim.isCertified('buyer', ref)).toBe(true);
    sim.now += 7 * DAY + 1;
    expect(await sim.isCertified('buyer', ref)).toBe(false);
  });
});

// ---------------------------------------------------------------------------------------------
describe('revocation by epoch rotation', () => {
  it('a revoked supplier cannot certify; retained suppliers keep working; old certificates survive', async () => {
    const { sim, lab, sk } = await setup();
    const old = batchRefOf('LOT-BEFORE');
    sim.attest(lab, 'beta', old, GOOD());
    await sim.certifyBatch('beta', old);

    // beta loses its GMP licence: rotate, re-approve acme + a new supplier (anonymity set >= 2), not beta
    await sim.rotateSupplierSet('regulator', false);
    expect(sim.ledger.epoch).toBe(2n);
    expect(sim.ledger.supplierCount).toBe(0n);
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.acme));
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.rogue));

    const nb = batchRefOf('LOT-BETA-AFTER');
    sim.attest(lab, 'beta', nb, GOOD());
    await expect(sim.certifyBatch('beta', nb)).rejects.toThrow(/not in the approved tree/);

    const na = batchRefOf('LOT-ACME-AFTER');
    sim.attest(lab, 'acme', na, GOOD());
    await sim.certifyBatch('acme', na);
    expect(sim.ledger.certificates.lookup(lotHash(na)).epoch).toBe(2n);
    expect(await sim.isCertified('buyer', old)).toBe(true); // invalidatePast = false
  });

  it('a revoked supplier holding a STALE pre-rotation Merkle path is rejected by the circuit', async () => {
    let stale: ReturnType<typeof witnesses.supplierMembershipPath>[1] | undefined;
    const w = await setup(DEFAULT_POLICY, {
      supplierMembershipPath: (ctx, cm) => {
        if (stale) return [ctx.privateState, stale];
        return witnesses.supplierMembershipPath(ctx, cm);
      },
    } as Partial<typeof witnesses>);
    const { sim, lab, sk } = w;
    // beta captures a valid path while still approved
    stale = sim.ledger.approvedSuppliers.findPathForLeaf(pureCircuits.supplierCommitment(sk.beta))!;
    await sim.rotateSupplierSet('regulator', false);
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.acme));
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.rogue));
    const ref = batchRefOf('LOT-STALE-PATH');
    sim.attest(lab, 'beta', ref, GOOD());
    await expect(sim.certifyBatch('beta', ref)).rejects.toThrow(/supplier is not approved/);
  });

  it('invalidatePast = true makes every earlier certificate stop verifying', async () => {
    const { sim, lab, sk } = await setup();
    const old = batchRefOf('LOT-OLD');
    sim.attest(lab, 'acme', old, GOOD());
    await sim.certifyBatch('acme', old);
    await sim.rotateSupplierSet('regulator', true);
    expect(sim.ledger.minAcceptedEpoch).toBe(2n);
    expect(await sim.isCertified('buyer', old)).toBe(false);

    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.acme));
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk.beta));
    const fresh = batchRefOf('LOT-NEW');
    sim.attest(lab, 'acme', fresh, GOOD());
    await sim.certifyBatch('acme', fresh);
    expect(await sim.isCertified('buyer', fresh)).toBe(true);
  });

  it('a compromised attestor key is removed by rotating the attestor set', async () => {
    const { sim, lab } = await setup();
    await sim.rotateAttestorSet('regulator', false);
    expect(sim.ledger.attestorCount).toBe(0n);
    const ref = batchRefOf('LOT-OLD-LAB');
    sim.attest(lab, 'acme', ref, GOOD());
    await expect(sim.certifyBatch('acme', ref)).rejects.toThrow(/attestor key is not in the approved tree/);
    const lab2 = newAttestor('replacement lab');
    await sim.approveAttestor('regulator', attestorCommitment(lab2));
    sim.attest(lab2, 'acme', ref, GOOD());
    await sim.certifyBatch('acme', ref);
    expect(await sim.isCertified('buyer', ref)).toBe(true);
  });
});

// ---------------------------------------------------------------------------------------------
describe('regulator key handover', () => {
  it('two-step propose/accept moves authority to the successor and removes it from the old key', async () => {
    const { sim, regSk } = await setup();
    const nextSk = randomBytes32();
    sim.updatePrivate('regulator', { newRegulatorSecretKey: nextSk });
    await sim.proposeRegulator('regulator');
    expect(sim.ledger.handoverOpen).toBe(true);
    expect(toHex(sim.ledger.pendingRegulator)).toBe(toHex(pureCircuits.regulatorPublicKey(nextSk)));
    expect(toHex(sim.ledger.regulator)).toBe(toHex(pureCircuits.regulatorPublicKey(regSk))); // not yet

    sim.addActor('successor', { regulatorSecretKey: nextSk });
    await sim.acceptRegulator('successor');
    expect(toHex(sim.ledger.regulator)).toBe(toHex(pureCircuits.regulatorPublicKey(nextSk)));
    expect(sim.ledger.handoverOpen).toBe(false);

    await expect(sim.approveSupplier('regulator', randomBytes32())).rejects.toThrow(/not the regulator/);
    await sim.approveSupplier('successor', randomBytes32());
  });

  it('accept fails without a proposal, and fails for anyone but the proposed key', async () => {
    const { sim } = await setup();
    sim.addActor('successor', { regulatorSecretKey: randomBytes32() });
    await expect(sim.acceptRegulator('successor')).rejects.toThrow(/no handover in progress/);
    sim.updatePrivate('regulator', { newRegulatorSecretKey: randomBytes32() });
    await sim.proposeRegulator('regulator');
    await expect(sim.acceptRegulator('successor')).rejects.toThrow(/not the proposed regulator/);
    await expect(sim.acceptRegulator('impostor')).rejects.toThrow(/not the proposed regulator/);
  });
});

// ---------------------------------------------------------------------------------------------
describe('selective disclosure and recall', () => {
  let w: World;
  beforeEach(async () => { w = await setup(); });

  it('the producer can disclose one lot\'s attested report', async () => {
    const ref = batchRefOf('LOT-AUDIT');
    const rec = w.sim.attest(w.lab, 'acme', ref, GOOD());
    await w.sim.certifyBatch('acme', ref);
    await w.sim.discloseBatchReport('acme', ref);
    const r = w.sim.ledger.disclosedReports.lookup(lotHash(ref));
    expect(r.readings).toEqual(rec.report.readings);
    expect(r.defectBps).toBe(20n);
  });

  it('another supplier cannot disclose someone else\'s lot', async () => {
    const ref = batchRefOf('LOT-NOT-YOURS');
    const rec = w.sim.attest(w.lab, 'acme', ref, GOOD());
    await w.sim.certifyBatch('acme', ref);
    w.sim.storeLot('beta', ref, rec);
    await expect(w.sim.discloseBatchReport('beta', ref)).rejects.toThrow(/did not certify this batch/);
  });

  it('the producer cannot disclose a different report than the one it certified', async () => {
    const ref = batchRefOf('LOT-SWAP');
    const rec = w.sim.attest(w.lab, 'acme', ref, GOOD());
    await w.sim.certifyBatch('acme', ref);
    w.sim.storeLot('acme', ref, { ...rec, report: { ...rec.report, defectBps: 0n } });
    await expect(w.sim.discloseBatchReport('acme', ref)).rejects.toThrow(/does not match commitment/);
  });

  it('recall by the regulator makes verification fail; unknown lots are rejected', async () => {
    const ref = batchRefOf('LOT-RECALL');
    w.sim.attest(w.lab, 'acme', ref, GOOD());
    await w.sim.certifyBatch('acme', ref);
    await w.sim.recallBatch('regulator', ref);
    expect(await w.sim.isCertified('buyer', ref)).toBe(false);
    expect(w.sim.ledger.certificates.lookup(lotHash(ref)).status).toBe(1); // recalled
    await expect(w.sim.recallBatch('regulator', batchRefOf('NOPE'))).rejects.toThrow(/unknown batch/);
  });

  it('a recalled lot cannot be re-certified to wash the recall', async () => {
    const ref = batchRefOf('LOT-WASH');
    w.sim.attest(w.lab, 'acme', ref, GOOD());
    await w.sim.certifyBatch('acme', ref);
    await w.sim.recallBatch('regulator', ref);
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/already certified/);
  });
});

// ---------------------------------------------------------------------------------------------
describe('privacy of the public ledger', () => {
  it('positive control: the state scanner DOES find values that are public by design', async () => {
    const { sim, regSk } = await setup();
    const dump = dumpPublicState(sim);
    expect(dump).toContain(trimmedHex(pureCircuits.regulatorPublicKey(regSk)));
  });

  it('after certify + disclose of ANOTHER lot, no secret key, attestor key, signature, salt or raw reading of a private lot is public', async () => {
    const { sim, lab, sk } = await setup();
    const priv = batchRefOf('LOT-PRIVATE');
    const rec = sim.attest(lab, 'acme', priv, reportOf([7.7, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7, 7.7], 60, 33));
    await sim.certifyBatch('acme', priv);
    const pub = batchRefOf('LOT-PUBLIC');
    sim.attest(lab, 'beta', pub, GOOD());
    await sim.certifyBatch('beta', pub);
    await sim.discloseBatchReport('beta', pub);

    const dump = dumpPublicState(sim);
    // the certificate itself is there (sanity check that the scan reaches the certificates map)
    expect(dump).toContain(trimmedHex(sim.ledger.certificates.lookup(lotHash(priv)).ownerTag));
    for (const secret of [sk.acme, sk.beta, rec.salt]) expect(dump).not.toContain(trimmedHex(secret));
    const bytes = (n: bigint) => n.toString(16).padStart(64, '0');
    expect(dump).not.toContain(bytes(lab.publicKey.x));
    expect(dump).not.toContain(bytes(rec.signature.r));
    expect(dump).not.toContain(bytes(rec.signature.s));
    // the private lot was never disclosed; the public one was
    expect(sim.ledger.disclosedReports.member(lotHash(priv))).toBe(false);
    expect(sim.ledger.disclosedReports.member(lotHash(pub))).toBe(true);
    // the certificate does not contain the producer's supplier commitment (which is a tree leaf)
    const cert = sim.ledger.certificates.lookup(lotHash(priv));
    expect(toHex(cert.ownerTag)).not.toBe(toHex(pureCircuits.supplierCommitment(sk.acme)));
  });

  it('owner tags of two lots from the same supplier are unlinkable', async () => {
    const { sim, lab } = await setup();
    const a = batchRefOf('LOT-X1');
    const b = batchRefOf('LOT-X2');
    sim.attest(lab, 'acme', a, GOOD());
    sim.attest(lab, 'acme', b, GOOD());
    await sim.certifyBatch('acme', a);
    await sim.certifyBatch('acme', b);
    expect(toHex(sim.ledger.certificates.lookup(lotHash(a)).ownerTag)).not.toBe(
      toHex(sim.ledger.certificates.lookup(lotHash(b)).ownerTag),
    );
  });

  it('QA commitments are hiding: same report, different salt => different commitment', () => {
    const r = GOOD();
    expect(toHex(pureCircuits.qaCommitment(r, randomBytes32()))).not.toBe(toHex(pureCircuits.qaCommitment(r, randomBytes32())));
  });
});

// ---------------------------------------------------------------------------------------------
describe('malicious clients (forged witnesses)', () => {
  it('forged supplier Merkle path (real siblings, fake leaf) is rejected', async () => {
    let acmeCm: Uint8Array = new Uint8Array();
    const w = await setup(DEFAULT_POLICY, {
      supplierMembershipPath: (ctx, cm) => {
        const real = ctx.ledger.approvedSuppliers.findPathForLeaf(acmeCm)!;
        return [ctx.privateState, { ...real, leaf: cm }];
      },
    } as Partial<typeof witnesses>);
    acmeCm = pureCircuits.supplierCommitment(w.sk.acme);
    const ref = batchRefOf('LOT-FORGED');
    w.sim.attest(w.lab, 'rogue', ref, GOOD());
    await expect(w.sim.certifyBatch('rogue', ref)).rejects.toThrow(/supplier is not approved/);
  });

  it('stolen path of another ACCREDITED attestor is rejected (leaf must equal the presented key)', async () => {
    let realLabCm: Uint8Array = new Uint8Array();
    const w = await setup(DEFAULT_POLICY, {
      attestorMembershipPath: (ctx) => [ctx.privateState, ctx.ledger.approvedAttestors.findPathForLeaf(realLabCm)!],
    } as Partial<typeof witnesses>);
    realLabCm = attestorCommitment(w.lab);
    const ref = batchRefOf('LOT-STOLEN-APATH');
    w.sim.attest(w.rogueLab, 'acme', ref, GOOD()); // signed by the rogue lab, presented with the real lab's path
    await expect(w.sim.certifyBatch('acme', ref)).rejects.toThrow(/attestor path does not match key/);
  });

  it('stolen path of another supplier is rejected (leaf must equal own commitment)', async () => {
    let acmeCm: Uint8Array = new Uint8Array();
    const w = await setup(DEFAULT_POLICY, {
      supplierMembershipPath: (ctx) => [ctx.privateState, ctx.ledger.approvedSuppliers.findPathForLeaf(acmeCm)!],
    } as Partial<typeof witnesses>);
    acmeCm = pureCircuits.supplierCommitment(w.sk.acme);
    const ref = batchRefOf('LOT-STOLEN');
    w.sim.attest(w.lab, 'rogue', ref, GOOD());
    await expect(w.sim.certifyBatch('rogue', ref)).rejects.toThrow(/path does not match supplier/);
  });
});
