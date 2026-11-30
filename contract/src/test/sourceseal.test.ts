// SPDX-License-Identifier: Apache-2.0
import { describe, it, expect, beforeEach } from 'vitest';
import {
  SourceSealSimulator,
  batchIdOf,
  randomBytes32,
  pureCircuits,
  toHex,
} from '../simulator.ts';

const REG_SK = randomBytes32();

async function setup() {
  const sim = await SourceSealSimulator.deploy(REG_SK, 30n, 50n); // ≤30 min excursion, ≤0.50% defects
  const acmeSk = randomBytes32();
  const betaSk = randomBytes32();
  sim.addActor('acme', { supplierSecretKey: acmeSk, batches: {} });
  sim.addActor('beta', { supplierSecretKey: betaSk, batches: {} });
  sim.addActor('rogue', { supplierSecretKey: randomBytes32(), batches: {} });
  sim.addActor('impostor', { regulatorSecretKey: randomBytes32(), batches: {} });
  sim.addActor('buyer', { batches: {} });
  await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(acmeSk));
  await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(betaSk));
  return { sim, acmeSk, betaSk };
}

const GOOD = { excursionMinutes: 12n, defectBps: 20n };
const HOT = { excursionMinutes: 95n, defectBps: 20n };
const DEFECTIVE = { excursionMinutes: 0n, defectBps: 400n };

describe('SourceSeal: deployment & policy', () => {
  it('stores the regulator public key and the initial policy', async () => {
    const { sim } = await setup();
    expect(toHex(sim.ledger.regulator)).toBe(toHex(pureCircuits.regulatorPublicKey(REG_SK)));
    expect(sim.ledger.maxExcursionMinutes).toBe(30n);
    expect(sim.ledger.maxDefectBps).toBe(50n);
    expect(sim.ledger.policyVersion).toBe(1n);
    expect(sim.ledger.supplierCount).toBe(2n);
  });

  it('only the regulator can approve suppliers or change policy', async () => {
    const { sim } = await setup();
    await expect(sim.approveSupplier('impostor', randomBytes32())).rejects.toThrow(/not the regulator/);
    await expect(sim.updatePolicy('impostor', 999n, 999n)).rejects.toThrow(/not the regulator/);
    await sim.updatePolicy('regulator', 20n, 40n);
    expect(sim.ledger.policyVersion).toBe(2n);
    expect(sim.ledger.maxExcursionMinutes).toBe(20n);
  });
});

describe('SourceSeal: batch certification', () => {
  let ctx: Awaited<ReturnType<typeof setup>>;
  beforeEach(async () => { ctx = await setup(); });

  it('approved supplier with compliant QA certifies a batch', async () => {
    const { sim } = ctx;
    const lot = batchIdOf('LOT-ACME-0001');
    sim.recordBatch('acme', lot, GOOD);
    await sim.certifyBatch('acme', lot);
    expect(await sim.isCertified('buyer', lot)).toBe(true);
    expect(sim.ledger.certifiedCount).toBe(1n);
    expect(sim.ledger.certificates.lookup(lot).policyVersion).toBe(1n);
  });

  it('unapproved supplier is rejected even with perfect QA', async () => {
    const { sim } = ctx;
    const lot = batchIdOf('LOT-ROGUE-0001');
    sim.recordBatch('rogue', lot, GOOD);
    await expect(sim.certifyBatch('rogue', lot)).rejects.toThrow(/not in the approved tree|not approved/);
    expect(await sim.isCertified('buyer', lot)).toBe(false);
  });

  it('rejects a cold-chain excursion over the limit', async () => {
    const { sim } = ctx;
    const lot = batchIdOf('LOT-ACME-HOT');
    sim.recordBatch('acme', lot, HOT);
    await expect(sim.certifyBatch('acme', lot)).rejects.toThrow(/excursion exceeds policy/);
  });

  it('rejects a defect rate over the limit', async () => {
    const { sim } = ctx;
    const lot = batchIdOf('LOT-ACME-DEF');
    sim.recordBatch('acme', lot, DEFECTIVE);
    await expect(sim.certifyBatch('acme', lot)).rejects.toThrow(/defect rate exceeds policy/);
  });

  it('a batch that failed passes after the regulator relaxes the policy (version recorded)', async () => {
    const { sim } = ctx;
    const lot = batchIdOf('LOT-ACME-HOT');
    sim.recordBatch('acme', lot, HOT);
    await sim.updatePolicy('regulator', 120n, 50n);
    await sim.certifyBatch('acme', lot);
    expect(sim.ledger.certificates.lookup(lot).policyVersion).toBe(2n);
  });

  it('a batch id cannot be certified twice (by anyone)', async () => {
    const { sim } = ctx;
    const lot = batchIdOf('LOT-SHARED-0001');
    sim.recordBatch('acme', lot, GOOD);
    sim.recordBatch('beta', lot, GOOD);
    await sim.certifyBatch('acme', lot);
    await expect(sim.certifyBatch('acme', lot)).rejects.toThrow(/already certified/);
    await expect(sim.certifyBatch('beta', lot)).rejects.toThrow(/already certified/);
  });

  it('a supplier approved later can still prove membership (historic roots)', async () => {
    const { sim } = ctx;
    const lateSk = randomBytes32();
    sim.addActor('late', { supplierSecretKey: lateSk, batches: {} });
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(lateSk));
    const lot = batchIdOf('LOT-LATE-0001');
    sim.recordBatch('late', lot, GOOD);
    await sim.certifyBatch('late', lot);
    expect(await sim.isCertified('buyer', lot)).toBe(true);
  });
});

describe('SourceSeal: privacy properties', () => {
  it('owner tags of two batches from the same supplier are unlinkable', async () => {
    const { sim } = await setup();
    const a = batchIdOf('LOT-ACME-A');
    const b = batchIdOf('LOT-ACME-B');
    sim.recordBatch('acme', a, GOOD);
    sim.recordBatch('acme', b, GOOD);
    await sim.certifyBatch('acme', a);
    await sim.certifyBatch('acme', b);
    const ta = toHex(sim.ledger.certificates.lookup(a).ownerTag);
    const tb = toHex(sim.ledger.certificates.lookup(b).ownerTag);
    expect(ta).not.toBe(tb);
  });

  it('the public ledger never contains the supplier key, its commitment-free identity, or raw QA values', async () => {
    const { sim, acmeSk } = await setup();
    const lot = batchIdOf('LOT-ACME-PRIV');
    const salt = randomBytes32();
    sim.recordBatch('acme', lot, { excursionMinutes: 7777n, defectBps: 33n }, salt);
    await sim.updatePolicy('regulator', 9000n, 50n);
    await sim.certifyBatch('acme', lot);

    const cert = sim.ledger.certificates.lookup(lot);
    // Certificate fields are hashes / commitments only.
    expect(toHex(cert.ownerTag)).not.toContain(toHex(acmeSk));
    expect(toHex(cert.qaCommitment)).toBe(
      toHex(pureCircuits.qaCommitment({ excursionMinutes: 7777n, defectBps: 33n }, salt)),
    );
    // Nothing was disclosed yet.
    expect(sim.ledger.disclosedReports.isEmpty()).toBe(true);
    // Scan the serialized public state for the secret key bytes.
    const dump = JSON.stringify(sim.state, (_k, v) =>
      v instanceof Uint8Array ? toHex(v) : typeof v === 'bigint' ? v.toString() : v,
    );
    expect(dump).not.toContain(toHex(acmeSk));
  });

  it('the commitment is hiding: same report + different salt gives a different commitment', () => {
    const r = { excursionMinutes: 1n, defectBps: 1n };
    expect(toHex(pureCircuits.qaCommitment(r, randomBytes32()))).not.toBe(
      toHex(pureCircuits.qaCommitment(r, randomBytes32())),
    );
  });
});

describe('SourceSeal: selective disclosure & recall', () => {
  it('the producing supplier can disclose the QA report of one batch', async () => {
    const { sim } = await setup();
    const lot = batchIdOf('LOT-ACME-AUDIT');
    sim.recordBatch('acme', lot, GOOD);
    await sim.certifyBatch('acme', lot);
    await sim.discloseBatchReport('acme', lot);
    const r = sim.ledger.disclosedReports.lookup(lot);
    expect(r.excursionMinutes).toBe(12n);
    expect(r.defectBps).toBe(20n);
  });

  it('another supplier cannot disclose (or fake) someone else\'s batch report', async () => {
    const { sim } = await setup();
    const lot = batchIdOf('LOT-ACME-AUDIT2');
    sim.recordBatch('acme', lot, GOOD);
    await sim.certifyBatch('acme', lot);
    sim.recordBatch('beta', lot, { excursionMinutes: 0n, defectBps: 0n });
    await expect(sim.discloseBatchReport('beta', lot)).rejects.toThrow(/did not certify this batch/);
  });

  it('the producer cannot disclose a different report than the one committed', async () => {
    const { sim } = await setup();
    const lot = batchIdOf('LOT-ACME-LIE');
    sim.recordBatch('acme', lot, GOOD);
    await sim.certifyBatch('acme', lot);
    // Supplier tries to rewrite history with a better-looking report (same salt lost / new salt).
    sim.recordBatch('acme', lot, { excursionMinutes: 0n, defectBps: 0n });
    await expect(sim.discloseBatchReport('acme', lot)).rejects.toThrow(/does not match commitment/);
  });

  it('the regulator can recall a batch without knowing who made it; only the regulator can', async () => {
    const { sim } = await setup();
    const lot = batchIdOf('LOT-BETA-RECALL');
    sim.recordBatch('beta', lot, GOOD);
    await sim.certifyBatch('beta', lot);
    await expect(sim.recallBatch('impostor', lot)).rejects.toThrow(/not the regulator/);
    await sim.recallBatch('regulator', lot);
    expect(await sim.isCertified('buyer', lot)).toBe(false);
    await expect(sim.recallBatch('regulator', batchIdOf('LOT-UNKNOWN'))).rejects.toThrow(/unknown batch/);
  });
});

describe('SourceSeal: malicious clients (forged witnesses)', () => {
  it('a forged Merkle path for an unapproved supplier is rejected by the circuit itself', async () => {
    // Malicious witness: reuse a REAL path from the tree but swap in our own leaf.
    let realPathSource: Uint8Array | undefined;
    const sim = await SourceSealSimulator.deploy(REG_SK, 30n, 50n, {
      supplierMembershipPath: ({ privateState, ledger }, commitment) => {
        const real = ledger.approvedSuppliers.findPathForLeaf(realPathSource!)!;
        return [privateState, { leaf: commitment, path: real.path }];
      },
    });
    const honestSk = randomBytes32();
    realPathSource = pureCircuits.supplierCommitment(honestSk);
    await sim.approveSupplier('regulator', realPathSource);
    sim.addActor('rogue', { supplierSecretKey: randomBytes32(), batches: {} });
    const lot = batchIdOf('LOT-FORGED-0001');
    sim.recordBatch('rogue', lot, GOOD);
    await expect(sim.certifyBatch('rogue', lot)).rejects.toThrow(/supplier is not approved/);
  });

  it('a path whose leaf is not the caller\'s commitment is rejected', async () => {
    let honestCm: Uint8Array | undefined;
    const sim = await SourceSealSimulator.deploy(REG_SK, 30n, 50n, {
      // Malicious witness: present the honest supplier's genuine path.
      supplierMembershipPath: ({ privateState, ledger }) =>
        [privateState, ledger.approvedSuppliers.findPathForLeaf(honestCm!)!],
    });
    honestCm = pureCircuits.supplierCommitment(randomBytes32());
    await sim.approveSupplier('regulator', honestCm);
    sim.addActor('rogue', { supplierSecretKey: randomBytes32(), batches: {} });
    const lot = batchIdOf('LOT-STOLEN-PATH');
    sim.recordBatch('rogue', lot, GOOD);
    await expect(sim.certifyBatch('rogue', lot)).rejects.toThrow(/membership path does not match supplier/);
  });

  it('a lying QA witness cannot bypass the policy check (values are constrained in-circuit)', async () => {
    const sim = await SourceSealSimulator.deploy(REG_SK, 30n, 50n, {
      batchQaReport: ({ privateState }) => [privateState, { excursionMinutes: 31n, defectBps: 0n }],
    });
    const sk = randomBytes32();
    await sim.approveSupplier('regulator', pureCircuits.supplierCommitment(sk));
    sim.addActor('s', { supplierSecretKey: sk, batches: {} });
    const lot = batchIdOf('LOT-EDGE-31');
    sim.recordBatch('s', lot, GOOD);
    await expect(sim.certifyBatch('s', lot)).rejects.toThrow(/excursion exceeds policy/);
  });
});
