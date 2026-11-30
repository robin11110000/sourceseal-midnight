# 🔏 SourceSeal: private supply-chain certification on Midnight

> Prove a production batch came from an **audited, approved supplier** and passed **cold-chain and QA thresholds**, without revealing **which supplier** made it or the **raw QA data**.

![Compact 0.36.1](https://img.shields.io/badge/compactc-0.36.1-4f46e5) ![language 0.28.0](https://img.shields.io/badge/language-0.28.0-4f46e5) ![compact--runtime 0.21.0](https://img.shields.io/badge/compact--runtime-0.21.0-4f46e5) ![tests 19 passing](https://img.shields.io/badge/tests-19%20passing-047857) ![license Apache-2.0](https://img.shields.io/badge/license-Apache--2.0-blue)

Submission for **AKINDO × Midnight: Build Privacy-First Apps on Midnight (Wave 3)** · Track: supply chain / manufacturing.

| | |
|---|---|
| 📄 Contract | [`contract/src/sourceseal.compact`](contract/src/sourceseal.compact) |
| 🧪 Tests | [`contract/src/test/sourceseal.test.ts`](contract/src/test/sourceseal.test.ts) (19 tests against the **compiled** circuits) |
| 🖥️ Live demo | **[sourceseal-midnight.vercel.app](https://sourceseal-midnight.vercel.app)**: runs the compiled contract **in your browser** (WebAssembly) · source in [`web/`](web) |
| 📊 Slide deck | [`docs/SourceSeal-deck.pdf`](docs/SourceSeal-deck.pdf) |
| 🎥 Demo video | _link added at submission_ |

---

## ⏱️ 60-second judge path

```bash
git clone <this repo> && cd sourceseal-midnight
npm --prefix contract install      # installs @midnight-ntwrk/compact-runtime 0.21.0 + vitest
npm run compile                    # compact compile → 6 ZK circuits (needs the `compact` CLI, compiler 0.36.1)
npm test                           # 19 tests, ~3 s
npm run install:web && npm run demo   # http://localhost:8787
```

The compiled JS/ZKIR output (`contract/src/managed/sourceseal/{contract,zkir,compiler}`) is committed, so `npm test` and the demo work **without** the Compact toolchain. Only the large prover keys are git-ignored. CI ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) installs compiler 0.36.1, compiles from source, typechecks and runs the tests on every push.

---

## The problem

Pharma, vaccine and food buyers (and customs) must verify that every batch:

1. comes from a manufacturer that passed a GMP/GDP audit, and
2. stayed within its cold-chain range and passed defect thresholds.

Today that means **sharing supplier identities** (which exposes sourcing strategy to competitors) and **raw sensor and QA logs** (commercially sensitive), or trusting **PDF certificates** that are easy to forge and hard to recall. Shared traceability ledgers stall because nobody wants to put their supplier list on them.

## The solution

| Step | Actor | What happens | What becomes public |
|---|---|---|---|
| 1 | Regulator / certification body | Audits a supplier off-chain, then calls `approveSupplier(commitment)`. The commitment is `H("sourceseal:supplier:cm", supplierSecretKey)`. | An opaque leaf in a `HistoricMerkleTree`. **No name.** |
| 2 | Supplier | Records QA data (excursion minutes, defect bps) in **private state**. | Nothing |
| 3 | Supplier | `certifyBatch(batchId)`: a ZK proof of (a) Merkle membership of its commitment, (b) `excursion ≤ policy`, (c) `defects ≤ policy`. | Batch id, a hiding **QA commitment**, a per-batch **owner tag** (unlinkable across batches), policy version |
| 4 | Buyer / customs | `isCertified(batchId)` | Nothing new |
| 5 | Supplier (optional) | `discloseBatchReport(batchId)`: **selective disclosure** of one batch's raw report, proven to open the stored commitment, callable only by the producer. | That one report |
| 6 | Regulator | `recallBatch(batchId)`: marks a certificate recalled **without learning who produced it**. The producer can still self-identify via its owner tag. | `recalled` status |

![demo](docs/screenshots/01-roles-and-verify.jpg)
![ledger vs private state](docs/screenshots/02-ledger-private-rejections.jpg)

---

## Midnight integration and the dual-ledger model

```
            PRIVATE (each party's machine)                     PUBLIC (contract ledger)
 ┌───────────────────────────────────────────┐      ┌────────────────────────────────────────┐
 │ regulatorSecretKey                         │      │ regulator          : Bytes<32>  (hash)  │
 │ supplierSecretKey                          │ ZK   │ maxExcursionMinutes, maxDefectBps       │
 │ batches[batchId] = { QaReport, salt }      │─────▶│ policyVersion      : Counter            │
 │ Merkle path (computed from public tree)    │proof │ approvedSuppliers  : HistoricMerkleTree │
 └───────────────────────────────────────────┘      │ certificates       : Map<batch, Cert>   │
             ▲  witnesses (witnesses.ts)            │ disclosedReports   : Map<batch, Qa>     │
             └──────────────────────────────────────│ supplierCount, certifiedCount           │
                                                     └────────────────────────────────────────┘
```

- **Witnesses** ([`contract/src/witnesses.ts`](contract/src/witnesses.ts)) feed private inputs: secret keys, QA reports, salts and the Merkle path. The path is computed locally with `findPathForLeaf`, so the leaf index (i.e. *which* supplier) never leaves the machine.
- **Every** ledger write of witness-derived data goes through an explicit `disclose()`. The compiler enforces this, so the privacy boundary is readable straight from the source.
- **`HistoricMerkleTree` + `checkRoot`** let a supplier prove membership against any past root. Approving new suppliers does not invalidate proofs built a moment earlier.
- **`persistentCommit`** gives a hiding commitment for QA data. The same report with a different salt yields a different commitment.
- **Domain-separated `persistentHash`** for keys, commitments and owner tags (`sourceseal:regulator:pk`, `sourceseal:supplier:cm`, `sourceseal:owner:tag`).

### Circuits (compiled by compactc 0.36.1)

| Circuit | Kind | Guards |
|---|---|---|
| `approveSupplier(commitment)` | proof | caller knows regulator secret |
| `updatePolicy(maxExcursion, maxDefect)` | proof | regulator only; bumps `policyVersion` |
| `certifyBatch(batchId)` | proof | not certified yet · `path.leaf == commitment(sk)` · `checkRoot(root(path))` · excursion ≤ policy · defects ≤ policy |
| `discloseBatchReport(batchId)` | proof | exists · `ownerTag(sk, batchId)` matches · report+salt opens `qaCommitment` |
| `recallBatch(batchId)` | proof | regulator only · batch exists |
| `isCertified(batchId)` | proof | read-only status |
| `regulatorPublicKey`, `supplierCommitment`, `ownerTag`, `qaCommitment` | pure | used identically on and off chain |

### Privacy boundary

| Never leaves the owner | Public by design |
|---|---|
| supplier & regulator secret keys | regulator key **hash** |
| which leaf of the tree a supplier is | tree root and leaf count |
| raw excursion minutes & defect bps | QA **commitment** |
| commitment salts | per-batch owner tag (unlinkable) |
| the list of batches a supplier produced | policy version, status, explicitly disclosed reports |

---

## Quality assurance

`npm test` runs **19 Vitest tests** that execute the **compiled** contract (`contract/src/managed/sourceseal/contract/index.js`) through `@midnight-ntwrk/compact-runtime`, via a reusable [`SourceSealSimulator`](contract/src/simulator.ts) that keeps a separate private state per actor and one shared public ledger.

| Area | Tests |
|---|---|
| Deployment & policy | regulator key and policy stored · non-regulator cannot approve or change policy · version bump |
| Certification | happy path · unapproved supplier rejected · excursion over limit rejected · defect rate over limit rejected · failing batch passes after policy change (version recorded) · no double certification (same or other supplier) · supplier approved later can still prove (historic roots) |
| Privacy | owner tags unlinkable across batches · **full public-state scan** finds no secret key bytes or raw QA values · commitments are hiding |
| Selective disclosure & recall | producer can disclose · other supplier cannot · producer cannot disclose a *different* report than committed · recall by regulator only · unknown batch rejected |
| **Malicious clients** | forged Merkle path (real siblings, fake leaf) rejected **by the circuit** · stolen path of another supplier rejected · lying QA witness still constrained by the in-circuit policy check |

The malicious-client tests replace the honest witnesses with adversarial ones. This shows the guarantees come from the **circuit constraints**, not from the honest client code.

---

## Web demo (live on Vercel · `npm run demo` locally)

A three-role UI (regulator · supplier · buyer) in [`web/`](web). There is no backend: [`web/src/engine.ts`](web/src/engine.ts) loads the **compiled** contract and `@midnight-ntwrk/compact-runtime`'s WebAssembly build, so every button executes a Compact circuit **in the visitor's browser**. The page shows the **public ledger** and **each supplier's private state** side by side, plus a circuit activity log listing exactly what each transaction disclosed.

Try: approve *Nordic Vaccines AB* → record QA (12 min / 20 bps) → **Certify** → verify as buyer ✅. Then try certifying as *Shadow Pharma Ltd (not audited)* ⛔, or a batch with 95 excursion minutes ⛔.

---

## Honest status and known limitations

- ✅ The Compact contract compiles (6 proof circuits, prover/verifier keys generated). It is tested against the compiled output, and the demo runs the compiled contract.
- ✅ **Deployed and exercised on Midnight Preview** (Preprod's public endpoints were decommissioned). Contract `4b37d66afa378476ac61a40ffdb2146b38bf63f663150b66594ef4b9aefefe02`; full lifecycle (deploy, approve, certify, disclose, certify, recall) with real ZK proofs from a local proof server. Tx hashes and blocks are in `deployments/preview.json`. Check live state with `cd contract && npm run verify:preview` (no wallet needed).
- The browser demo runs the same compiled contract locally through `compact-runtime`; the Preview lifecycle is driven by `npm run deploy:preview`. A Lace wallet connector in the UI is on the roadmap.
- ⚠️ QA values are self-reported by the supplier, so the proof guarantees *policy compliance of the committed data*, not sensor honesty. The roadmap adds **signed data-logger attestations** (the device key signs readings and the circuit verifies the signature).
- ⚠️ Removing a supplier from the tree is not supported (append-only `HistoricMerkleTree`). Revocation will use a nullifier/epoch scheme.

## Roadmap

1. A Lace wallet connector in the UI so the web demo can submit to Preview directly.
2. IoT data-logger signature verification inside `certifyBatch`.
3. Supplier revocation (epoch roots) and multi-regulator, per-region policies.
4. Pilot: one certification body plus 3–5 cold-chain suppliers. Per-certificate fee for issuers; verification is free for buyers.

## Market

Target users are certification bodies, contract manufacturers and pharma/food distributors that already run GMP/GDP audits. Batch-level traceability rules (US DSCSA, EU FMD) push for interoperable verification, but shared ledgers stall over supplier confidentiality. That confidentiality is the gap SourceSeal closes.

## Repository layout

```
contract/
  src/sourceseal.compact         Compact contract (Apache-2.0)
  src/witnesses.ts               private-state witnesses
  src/simulator.ts               multi-actor simulator over the compiled contract
  src/test/sourceseal.test.ts    19 tests
  src/managed/sourceseal/        compiler output (contract JS, ZKIR, contract-info; keys git-ignored)
web/
  index.html, src/engine.ts      three-role browser demo (Vite + compact-runtime WASM), deployed on Vercel
docs/
  SourceSeal-deck.pdf, deck.html, screenshots/, VIDEO_SCRIPT.md
.github/workflows/ci.yml         compile + typecheck + test
```

## License

Apache License 2.0. See [LICENSE](LICENSE). Built on [Midnight](https://midnight.network) with Compact and `@midnight-ntwrk/compact-runtime`. #midnightntwrk
