// SPDX-License-Identifier: Apache-2.0
//
// Fails if any assert() in the Compact contract is not triggered by at least one test.
// It collects every `toThrow(/regex/)` in the test files and requires each assert message to match one.
// Run: node scripts/check-asserts.mjs   (also runs in CI)
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const src = fs.readFileSync(path.join(root, 'src/sourceseal.compact'), 'utf8');
const asserts = [...new Set([...src.matchAll(/assert\([\s\S]*?"(SourceSeal: [^"]+)"\)/g)].map((m) => m[1]))];

const testDir = path.join(root, 'src/test');
const tests = fs.readdirSync(testDir).filter((f) => f.endsWith('.test.ts')).map((f) => fs.readFileSync(path.join(testDir, f), 'utf8')).join('\n');
const regexes = [...tests.matchAll(/toThrow\(\/((?:\\\/|[^/])+)\/\)/g)].map((m) => new RegExp(m[1]));

let missing = 0;
for (const msg of asserts) {
  const hit = regexes.some((r) => r.test(msg));
  console.log(`${hit ? '✓' : '✗'} ${msg}`);
  if (!hit) missing++;
}
console.log(`\n${asserts.length - missing}/${asserts.length} contract asserts are triggered by a test`);
process.exit(missing ? 1 : 0);
