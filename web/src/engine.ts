// SPDX-License-Identifier: Apache-2.0
//
// SourceSeal demo engine. Executes the COMPILED SourceSeal Compact contract via
// @midnight-ntwrk/compact-runtime (local simulator, no proofs submitted).
// Runs entirely in the browser: the contract executes client-side via the runtime's WebAssembly build.
import {
  SourceSealSimulator,
  batchIdOf,
  randomBytes32,
  pureCircuits,
  toHex,
} from '../../contract/src/simulator.ts';

type Supplier = { id: string; display: string; sk: Uint8Array; approved: boolean };
type LogEntry = { t: string; actor: string; circuit: string; ok: boolean; detail: string; disclosed?: string };

let sim!: SourceSealSimulator;
let suppliers: Supplier[] = [];
const labels = new Map<string, string>(); // hex batch id -> label
let log: LogEntry[] = [];

const decodeLabel = (hex: string) => labels.get(hex) ?? hex.slice(0, 16) + '…';

async function reset() {
  sim = await SourceSealSimulator.deploy(randomBytes32(), 30n, 50n);
  suppliers = [
    { id: 'nordic', display: 'Nordic Vaccines AB', sk: randomBytes32(), approved: false },
    { id: 'andes', display: 'Andes Cold Foods', sk: randomBytes32(), approved: false },
    { id: 'shadow', display: 'Shadow Pharma Ltd (not audited)', sk: randomBytes32(), approved: false },
  ];
  for (const s of suppliers) sim.addActor(s.id, { supplierSecretKey: s.sk, batches: {} });
  sim.addActor('buyer', { batches: {} });
  labels.clear();
  log = [{ t: now(), actor: 'regulator', circuit: 'constructor', ok: true, detail: 'Contract deployed with policy: excursion ≤ 30 min, defects ≤ 50 bps', disclosed: 'regulator public key, policy' }];
}

const now = () => new Date().toLocaleTimeString();

function publicView() {
  const l = sim.ledger;
  const certs = [...l.certificates].map(([id, c]) => ({
    batch: decodeLabel(toHex(id)),
    qaCommitment: toHex(c.qaCommitment),
    ownerTag: toHex(c.ownerTag),
    policyVersion: Number(c.policyVersion),
    status: c.status === 0 ? 'active' : 'recalled',
  }));
  const disclosed = [...l.disclosedReports].map(([id, r]) => ({
    batch: decodeLabel(toHex(id)),
    excursionMinutes: Number(r.excursionMinutes),
    defectBps: Number(r.defectBps),
  }));
  return {
    regulator: toHex(l.regulator),
    policy: { maxExcursionMinutes: Number(l.maxExcursionMinutes), maxDefectBps: Number(l.maxDefectBps), version: Number(l.policyVersion) },
    supplierTreeRoot: l.approvedSuppliers.root().field.toString(16).slice(0, 24) + '…',
    supplierCount: Number(l.supplierCount),
    certifiedCount: Number(l.certifiedCount),
    certificates: certs,
    disclosedReports: disclosed,
  };
}

function privateView() {
  return suppliers.map((s) => {
    const ps = sim.actor(s.id).privateState;
    return {
      id: s.id,
      display: s.display,
      approved: s.approved,
      secretKey: toHex(s.sk).slice(0, 16) + '…',
      commitment: toHex(pureCircuits.supplierCommitment(s.sk)).slice(0, 16) + '…',
      batches: Object.entries(ps.batches).map(([hex, b]) => ({
        batch: decodeLabel(hex),
        excursionMinutes: Number(b.report.excursionMinutes),
        defectBps: Number(b.report.defectBps),
        certified: sim.ledger.certificates.member(batchIdOf(decodeLabel(hex))),
      })),
    };
  });
}

const cleanErr = (e: unknown) => {
  const m = e instanceof Error ? e.message : String(e);
  const hit = m.match(/SourceSeal[^'"\n]*/);
  return hit ? hit[0] : m.split('\n')[0];
};

async function run(actor: string, circuit: string, detail: string, disclosed: string, fn: () => Promise<unknown>) {
  try {
    const result = await fn();
    log.unshift({ t: now(), actor, circuit, ok: true, detail, disclosed });
    return { ok: true, result };
  } catch (e) {
    const msg = cleanErr(e);
    log.unshift({ t: now(), actor, circuit, ok: false, detail: `${detail} → REJECTED: ${msg}` });
    return { ok: false, error: msg };
  }
}

const supplierById = (id: string) => {
  const s = suppliers.find((x) => x.id === id);
  if (!s) throw new Error('unknown supplier');
  return s;
};

export async function handleApi(p: string, body: any): Promise<any> {
  if (!suppliers.length) await reset();
  if (p === '/api/state') return { public: publicView(), private: privateView(), log };
  if (p === '/api/reset') { await reset(); return { ok: true }; }
  if (p === '/api/approve') {
    const s = supplierById(body.supplier);
    const r = await run('regulator', 'approveSupplier', `Approve ${s.display}`, 'opaque supplier commitment (no name)', () =>
      sim.approveSupplier('regulator', pureCircuits.supplierCommitment(s.sk)));
    if (r.ok) s.approved = true;
    return r;
  }
  if (p === '/api/policy') {
    const ex = BigInt(body.maxExcursion), de = BigInt(body.maxDefect);
    return run('regulator', 'updatePolicy', `Set policy: excursion ≤ ${ex} min, defects ≤ ${de} bps`, 'new policy values', () =>
      sim.updatePolicy('regulator', ex, de));
  }
  if (p === '/api/batch') {
    const s = supplierById(body.supplier);
    const label = String(body.label).trim();
    const id = batchIdOf(label);
    labels.set(toHex(id), label);
    sim.recordBatch(s.id, id, { excursionMinutes: BigInt(body.excursion), defectBps: BigInt(body.defect) });
    log.unshift({ t: now(), actor: s.id, circuit: '(private state)', ok: true, detail: `${s.display} recorded QA for ${label} locally: ${body.excursion} min, ${body.defect} bps`, disclosed: 'nothing' });
    return { ok: true };
  }
  if (p === '/api/certify') {
    const s = supplierById(body.supplier);
    const id = batchIdOf(body.label);
    return run(s.id, 'certifyBatch', `${s.display} certifies ${body.label} with a ZK proof`, 'batch id, QA commitment, unlinkable owner tag', () =>
      sim.certifyBatch(s.id, id));
  }
  if (p === '/api/disclose') {
    const s = supplierById(body.supplier);
    return run(s.id, 'discloseBatchReport', `${s.display} selectively discloses QA for ${body.label}`, 'raw QA report of this ONE batch', () =>
      sim.discloseBatchReport(s.id, batchIdOf(body.label)));
  }
  if (p === '/api/recall') {
    return run('regulator', 'recallBatch', `Recall ${body.label}`, 'recalled status', () =>
      sim.recallBatch('regulator', batchIdOf(body.label)));
  }
  if (p === '/api/verify') {
    const label = String(body.label);
    const r = await run('buyer', 'isCertified', `Buyer verifies ${label}`, 'nothing new', () => sim.isCertified('buyer', batchIdOf(label)));
    return r;
  }
  return null;
}

