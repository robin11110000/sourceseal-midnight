// SPDX-License-Identifier: Apache-2.0
//
// SourceSeal v2 demo engine. Executes the COMPILED SourceSeal Compact contract via
// @midnight-ntwrk/compact-runtime entirely in the browser (WebAssembly). Attestor signatures are real
// ECDSA P-256 signatures (@noble/curves) and are verified by the compiled certifyBatch circuit.
// No proofs are submitted from this mode; see chain.ts for the live Midnight Preview connection.
import { SourceSealSimulator, DEFAULT_POLICY, pureCircuits, randomBytes32, toHex, type Policy } from '../../contract/src/simulator.ts';
import {
  newAttestor,
  attestorCommitment,
  batchRefOf,
  decodeTemp,
  reportOf,
  type Attestor,
} from '../../contract/src/attestor.ts';

type Supplier = { id: string; display: string; sk: Uint8Array; approved: boolean };
type Logger = { id: string; display: string; a: Attestor; approved: boolean };
type LogEntry = { t: string; actor: string; circuit: string; ok: boolean; detail: string; disclosed?: string };

const DAY = 24 * 3600;
let sim!: SourceSealSimulator;
let suppliers: Supplier[] = [];
let loggers: Logger[] = [];
const labels = new Map<string, string>(); // hex lot hash -> human lot reference
let log: LogEntry[] = [];
let startTime = 0;

const now = () => new Date().toLocaleTimeString();
const lotHex = (label: string) => toHex(pureCircuits.lotHashOf(batchRefOf(label)));
const labelOf = (hex: string) => labels.get(hex) ?? hex.slice(0, 16) + '…';

export const PROFILES: Record<string, number[]> = {
  compliant: [4, 4.5, 5, 5.2, 4.8, 4.1, 3.9, 4.4, 5.5, 6, 5.1, 4.7],
  'one hot hour': [4, 4.2, 9.5, 4.4, 4.1, 4, 4.3, 4.6, 5, 4.8, 4.4, 4.2],
  frozen: [4, -1, -1.5, 3.8, 4, 4.1, 4.2, 4.4, 4.1, 4, 4.2, 4.3],
};

async function reset() {
  sim = await SourceSealSimulator.deploy(randomBytes32(), DEFAULT_POLICY);
  startTime = sim.now;
  suppliers = [
    { id: 'nordic', display: 'Nordic Vaccines AB', sk: randomBytes32(), approved: false },
    { id: 'andes', display: 'Andes Cold Foods', sk: randomBytes32(), approved: false },
    { id: 'baltic', display: 'Baltic Biologics', sk: randomBytes32(), approved: false },
    { id: 'shadow', display: 'Shadow Pharma Ltd (not audited)', sk: randomBytes32(), approved: false },
  ];
  loggers = [
    { id: 'coldtrace', display: 'ColdTrace logger #A17 (accredited)', a: newAttestor('ColdTrace #A17'), approved: false },
    { id: 'cheap', display: 'NoName logger (not accredited)', a: newAttestor('NoName'), approved: false },
  ];
  for (const s of suppliers) sim.addActor(s.id, { supplierSecretKey: s.sk });
  sim.addActor('buyer');
  labels.clear();
  log = [{
    t: now(), actor: 'regulator', circuit: 'constructor', ok: true,
    detail: 'Contract deployed. Policy: 2.0–8.0 °C, ≤ 30 min out of range, ≤ 50 bps defects, anonymity set ≥ 2',
    disclosed: 'regulator key hash, policy',
  }];
}

function publicView() {
  const l = sim.ledger;
  return {
    regulator: toHex(l.regulator),
    policy: {
      minTemp: decodeTemp(l.minTempDeci), maxTemp: decodeTemp(l.maxTempDeci),
      maxExcursionMinutes: Number(l.maxExcursionMinutes), maxDefectBps: Number(l.maxDefectBps),
      minSuppliers: Number(l.minSuppliers), version: Number(l.policyVersion),
    },
    epoch: Number(l.epoch),
    minAcceptedEpoch: Number(l.minAcceptedEpoch),
    supplierTreeRoot: (l.approvedSuppliers.root()?.field ?? 0n).toString(16).slice(0, 20) + '…',
    supplierCount: Number(l.supplierCount),
    attestorCount: Number(l.attestorCount),
    certifiedCount: Number(l.certifiedCount),
    certificates: [...l.certificates].map(([id, c]) => {
      const expired = Number(c.validUntil) <= sim.now;
      const stale = c.epoch < l.minAcceptedEpoch;
      return {
        lot: labelOf(toHex(id)),
        qaCommitment: toHex(c.qaCommitment),
        ownerTag: toHex(c.ownerTag),
        policyVersion: Number(c.policyVersion),
        epoch: Number(c.epoch),
        validUntil: new Date(Number(c.validUntil) * 1000).toISOString().slice(0, 10),
        status: c.status !== 0 ? 'recalled' : stale ? 'revoked epoch' : expired ? 'expired' : 'active',
      };
    }),
    disclosedReports: [...l.disclosedReports].map(([id, r]) => ({
      lot: labelOf(toHex(id)),
      readings: r.readings.map(decodeTemp),
      intervalMinutes: Number(r.intervalMinutes),
      defectBps: Number(r.defectBps),
    })),
  };
}

function privateView() {
  return {
    suppliers: suppliers.map((s) => ({
      id: s.id,
      display: s.display,
      approved: s.approved,
      secretKey: toHex(s.sk).slice(0, 16) + '…',
      commitment: toHex(pureCircuits.supplierCommitment(s.sk)).slice(0, 16) + '…',
      lots: Object.entries(sim.actor(s.id).privateState.lots).map(([hex, r]) => ({
        lot: labelOf(hex),
        readings: r.report.readings.map(decodeTemp),
        intervalMinutes: Number(r.report.intervalMinutes),
        defectBps: Number(r.report.defectBps),
        excursion: Number(pureCircuits.excursionMinutes(r.report, sim.ledger.minTempDeci, sim.ledger.maxTempDeci)),
        signedBy: loggers.find((g) => g.a.publicKey.x === r.attestorKey.x)?.display ?? 'unknown key',
        signature: r.signature.r.toString(16).slice(0, 12) + '…',
        certified: sim.ledger.certificates.member(pureCircuits.lotHashOf(batchRefOf(labelOf(hex)))),
      })),
    })),
    loggers: loggers.map((g) => ({
      id: g.id, display: g.display, approved: g.approved,
      publicKey: g.a.publicKey.x.toString(16).slice(0, 16) + '…',
      commitment: toHex(attestorCommitment(g.a)).slice(0, 16) + '…',
    })),
  };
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

const byId = <T extends { id: string }>(xs: T[], id: string): T => {
  const x = xs.find((y) => y.id === id);
  if (!x) throw new Error(`unknown id ${id}`);
  return x;
};

const note = (actor: string, detail: string, disclosed = 'nothing (off-chain)') =>
  log.unshift({ t: now(), actor, circuit: '(off-chain)', ok: true, detail, disclosed });

const readingsFrom = (body: any): number[] => {
  const raw: unknown[] = Array.isArray(body.readings) ? body.readings : PROFILES[String(body.profile)] ?? PROFILES.compliant;
  const xs = raw.map(Number);
  if (xs.length !== 12 || xs.some((x) => !Number.isFinite(x))) throw new Error('need 12 numeric temperature samples');
  return xs;
};

export async function handleApi(p: string, body: any = {}): Promise<any> {
  if (!suppliers.length) await reset();
  switch (p) {
    case '/api/state':
      return {
        public: publicView(),
        private: privateView(),
        log,
        clock: { now: new Date(sim.now * 1000).toISOString().slice(0, 16).replace('T', ' '), daysAhead: Math.round((sim.now - startTime) / DAY) },
        profiles: PROFILES,
      };
    case '/api/reset':
      await reset();
      return { ok: true };

    // ------------------------------------------------------------- regulator
    case '/api/approve': {
      const s = byId(suppliers, body.supplier);
      const r = await run('regulator', 'approveSupplier', `Approve supplier ${s.display}`, 'opaque supplier commitment (no name)', () =>
        sim.approveSupplier('regulator', pureCircuits.supplierCommitment(s.sk)));
      if (r.ok) s.approved = true;
      return r;
    }
    case '/api/approveLogger': {
      const g = byId(loggers, body.logger);
      const r = await run('regulator', 'approveAttestor', `Accredit ${g.display}`, 'opaque attestor-key commitment', () =>
        sim.approveAttestor('regulator', attestorCommitment(g.a)));
      if (r.ok) g.approved = true;
      return r;
    }
    case '/api/policy': {
      const pol: Policy = {
        minTempDeci: BigInt(Math.round(Number(body.minTemp) * 10) + 500),
        maxTempDeci: BigInt(Math.round(Number(body.maxTemp) * 10) + 500),
        maxExcursionMinutes: BigInt(body.maxExcursion),
        maxDefectBps: BigInt(body.maxDefect),
        minSuppliers: BigInt(body.minSuppliers),
      };
      return run('regulator', 'updatePolicy',
        `Policy: ${body.minTemp}–${body.maxTemp} °C, ≤ ${body.maxExcursion} min out of range, ≤ ${body.maxDefect} bps, anonymity set ≥ ${body.minSuppliers}`,
        'new policy values', () => sim.updatePolicy('regulator', pol));
    }
    case '/api/revoke': {
      // Revoke = rotate the supplier set and re-approve everyone who is still approved except the revoked one.
      const victim = byId(suppliers, body.supplier);
      const invalidate = Boolean(body.invalidatePast);
      const r = await run('regulator', 'rotateSupplierSet',
        `Revoke ${victim.display}: start a new epoch${invalidate ? ' and invalidate all earlier certificates' : ''}`,
        'epoch number (+ minimum accepted epoch)', () => sim.rotateSupplierSet('regulator', invalidate));
      if (!r.ok) return r;
      victim.approved = false;
      for (const s of suppliers.filter((x) => x.approved)) {
        await run('regulator', 'approveSupplier', `Re-approve ${s.display} in the new epoch`, 'opaque supplier commitment', () =>
          sim.approveSupplier('regulator', pureCircuits.supplierCommitment(s.sk)));
      }
      return r;
    }
    case '/api/recall':
      return run('regulator', 'recallBatch', `Recall lot ${body.label}`, 'recalled status', () =>
        sim.recallBatch('regulator', batchRefOf(String(body.label))));

    // ------------------------------------------------------------- attestor (data logger / QA lab)
    case '/api/attest': {
      const s = byId(suppliers, body.supplier);
      const g = byId(loggers, body.logger);
      const label = String(body.label).trim();
      const readings = readingsFrom(body);
      const report = reportOf(readings, Number(body.interval ?? 60), Number(body.defect ?? 20));
      labels.set(lotHex(label), label);
      sim.attest(g.a, s.id, batchRefOf(label), report, BigInt(sim.now + Number(body.validDays ?? 30) * DAY));
      note(g.display, `${g.display} measured lot ${label} (${readings.length} samples, every ${body.interval ?? 60} min, ${body.defect ?? 20} bps) and signed it for ${s.display} with its P-256 key`);
      return { ok: true };
    }

    // ------------------------------------------------------------- supplier
    case '/api/certify': {
      const s = byId(suppliers, body.supplier);
      return run(s.id, 'certifyBatch', `${s.display} certifies lot ${body.label} with a ZK proof`,
        'lot hash, QA commitment, unlinkable owner tag, expiry', () => sim.certifyBatch(s.id, batchRefOf(String(body.label))));
    }
    case '/api/disclose': {
      const s = byId(suppliers, body.supplier);
      return run(s.id, 'discloseBatchReport', `${s.display} selectively discloses lot ${body.label}`,
        'the raw report of this ONE lot', () => sim.discloseBatchReport(s.id, batchRefOf(String(body.label))));
    }

    // ------------------------------------------------------------- attacks (one click each)
    case '/api/attack/tamper': {
      // The supplier "fixes" its readings AFTER the logger signed them.
      const s = byId(suppliers, body.supplier);
      const label = String(body.label);
      const key = lotHex(label);
      const rec = sim.actor(s.id).privateState.lots[key];
      if (!rec) return { ok: false, skipped: true, error: 'sign a lot for this supplier first' };
      if (sim.ledger.certificates.member(pureCircuits.lotHashOf(batchRefOf(label))))
        return { ok: false, skipped: true, error: 'this lot is already certified; sign a fresh lot to try the attack' };
      const cooled = { ...rec.report, readings: rec.report.readings.map(() => 545n) };
      sim.storeLot(s.id, batchRefOf(label), { ...rec, report: cooled });
      const r = await run(s.id, 'certifyBatch', `ATTACK: ${s.display} rewrites all readings to 4.5 °C after signing, then certifies ${label}`,
        '—', () => sim.certifyBatch(s.id, batchRefOf(label)));
      sim.storeLot(s.id, batchRefOf(label), rec); // restore the honest record
      return r;
    }
    case '/api/attack/squat': {
      // Another approved supplier steals a signed attestation and races to certify the lot first.
      const victim = byId(suppliers, body.supplier);
      const thief = suppliers.find((x) => x.approved && x.id !== victim.id);
      if (!thief) return { ok: false, skipped: true, error: 'approve a second supplier first' };
      const label = String(body.label);
      const rec = sim.actor(victim.id).privateState.lots[lotHex(label)];
      if (!rec) return { ok: false, skipped: true, error: 'sign a lot for this supplier first' };
      if (sim.ledger.certificates.member(pureCircuits.lotHashOf(batchRefOf(label))))
        return { ok: false, skipped: true, error: 'this lot is already certified; sign a fresh lot to try the attack' };
      const before = sim.actor(thief.id).privateState.lots;
      sim.storeLot(thief.id, batchRefOf(label), rec);
      const r = await run(thief.id, 'certifyBatch', `ATTACK: ${thief.display} steals ${victim.display}'s attestation and tries to certify ${label} first`,
        '—', () => sim.certifyBatch(thief.id, batchRefOf(label)));
      sim.updatePrivate(thief.id, { lots: before });
      return r;
    }

    // ------------------------------------------------------------- buyer
    case '/api/verify': {
      const label = String(body.label);
      return run('buyer', 'isCertified', `Buyer / customs verifies lot ${label}`, 'nothing new', () =>
        sim.isCertified('buyer', batchRefOf(label)));
    }
    case '/api/timeTravel': {
      sim.now += Number(body.days ?? 30) * DAY;
      note('clock', `Block time moved forward ${body.days ?? 30} days`);
      return { ok: true };
    }
  }
  return null;
}
