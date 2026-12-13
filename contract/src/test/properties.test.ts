// SPDX-License-Identifier: Apache-2.0
//
// Property-based tests (fast-check): the compiled circuits must agree with an independent
// TypeScript reference model of the policy on randomly generated reports.

import { describe, it, expect } from 'vitest';
import fc from 'fast-check';
import { DEFAULT_POLICY, pureCircuits, batchRefOf } from '../simulator.ts';
import type { QaReport } from '../simulator.ts';
import { setup } from './helpers.ts';

/** Reference model, written independently of the Compact code. */
const refExcursion = (r: QaReport, lo: bigint, hi: bigint): bigint =>
  BigInt(r.readings.filter((x) => x < lo || x > hi).length) * r.intervalMinutes;

const refCompliant = (r: QaReport): boolean =>
  refExcursion(r, DEFAULT_POLICY.minTempDeci, DEFAULT_POLICY.maxTempDeci) <= DEFAULT_POLICY.maxExcursionMinutes &&
  r.defectBps <= DEFAULT_POLICY.maxDefectBps;

// Readings around the 2-8 C band (encoded 520..580), intervals 1..120 min, defects 0..200 bps.
const reading = fc.oneof(fc.integer({ min: 0, max: 1500 }), fc.integer({ min: 500, max: 600 }), fc.constantFrom(519, 520, 580, 581));
const report = fc.record({
  readings: fc.array(reading.map(BigInt), { minLength: 12, maxLength: 12 }),
  intervalMinutes: fc.integer({ min: 1, max: 120 }).map(BigInt),
  defectBps: fc.oneof(fc.integer({ min: 0, max: 200 }), fc.constantFrom(49, 50, 51)).map(BigInt),
});

describe('property: in-circuit excursion computation matches the reference model', () => {
  it('excursionMinutes(report, lo, hi) == reference for 500 random reports and bands', () => {
    fc.assert(
      fc.property(report, fc.integer({ min: 0, max: 1500 }), fc.integer({ min: 0, max: 1500 }), (r, a, b) => {
        const lo = BigInt(Math.min(a, b));
        const hi = BigInt(Math.max(a, b));
        expect(pureCircuits.excursionMinutes(r, lo, hi)).toBe(refExcursion(r, lo, hi));
      }),
      { numRuns: 500 },
    );
  });
});

describe('property: certifyBatch succeeds IFF the reference policy says the report is compliant', () => {
  it('holds for 40 random attested reports (each runs the full certify circuit)', async () => {
    const w = await setup();
    let i = 0;
    let accepted = 0;
    await fc.assert(
      fc.asyncProperty(report, async (r) => {
        const ref = batchRefOf(`PROP-${i++}`);
        w.sim.attest(w.lab, 'acme', ref, r);
        const ok = await w.sim.certifyBatch('acme', ref).then(() => true, (e: Error) => {
          if (!/exceeds policy/.test(e.message)) throw e; // any other failure is a bug
          return false;
        });
        if (ok) accepted++;
        expect(ok).toBe(refCompliant(r));
      }),
      { numRuns: 40 },
    );
    expect(i).toBe(40);
    expect(accepted).toBeGreaterThan(0); // the generator must exercise both branches
  }, 120_000);
});
