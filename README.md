# 🔏 SourceSeal: hardware-attested, private supply-chain certification on Midnight

Prove a vaccine or food lot came from an **audited supplier** and that an **accredited cold-chain data logger signed** a temperature record that stayed in range, **without revealing who the supplier is or the readings**.

Built for AKINDO × Midnight *Build Privacy-First Apps on Midnight* · track: supply chain / manufacturing · licence Apache-2.0 · `#midnightntwrk`

| | |
|---|---|
| 📄 Contract | [`contract/src/sourceseal.compact`](contract/src/sourceseal.compact): 11 proof circuits, compiler 0.36.1 |
| 🧪 Tests | 45 tests on the compiled circuits (43 scenario + 2 property-based), 17/17 asserts attacked, 3 browser end-to-end tests ([output](docs/test-output.txt)) |
| 🛡️ Threat model | [`docs/THREAT_MODEL.md`](docs/THREAT_MODEL.md): guarantees, each mapped to its circuit check and the test that attacks it |
| 🖥️ Live demo | [sourceseal-midnight-v2.vercel.app](https://sourceseal-midnight-v2.vercel.app): compiled contract in your browser + live read of Midnight Preview |
| 🔗 On-chain | **v2 live on Midnight Preview**: `cd1a71ac…fa70`, 16 txs incl. in-circuit ECDSA certification ([status](#on-chain-status)) |
| 📊 Deck · 🎥 video | [`docs/SourceSeal-deck.pdf`](docs/SourceSeal-deck.pdf) · [`docs/VIDEO_SCRIPT.md`](docs/VIDEO_SCRIPT.md) |
| 🔄 What changed | [`docs/CHANGES.md`](docs/CHANGES.md): v1 (Wave 3 submission) → v2 |

## ⏱️ Verify it yourself in 2 minutes

```bash
git clone https://github.com/robin11110000/sourceseal-midnight && cd sourceseal-midnight
npm --prefix contract install
npm test                     # 45 tests against the COMPILED circuits (~12 s)
npm run check:asserts        # every assert in the contract is triggered by a test
npm run verify:preview       # reads the live contract from Midnight Preview's public indexer (no wallet)
npm run install:web && npm run demo   # http://localhost:8787 → click "▶ 60-second guided tour"
```

The compiled output (`contract/src/managed/sourceseal/{contract,zkir,compiler}`) is committed, so tests and the demo run without the Compact toolchain. To rebuild from source: `npm run compile` (compiler 0.36.1). CI recompiles and fails if the committed output differs; the compiler is byte-for-byte deterministic, including verifier-key hashes.

## The problem

Pharma, vaccine and food buyers (and customs) must check, for every lot, that it **(1)** comes from a manufacturer that passed a GMP/GDP audit and **(2)** stayed within its cold-chain range and passed QA.

Today that means either sharing supplier identities and raw sensor logs (which exposes sourcing and quality data to competitors), or trusting PDF certificates that are easy to forge and hard to recall. Shared traceability ledgers stall because nobody wants to publish their supplier list.

## How SourceSeal works

![overview](docs/screenshots/v2-01-overview.jpg)

| # | Actor | Action | What becomes public |
|---|---|---|---|
| 1 | Regulator / certification body | Audits a supplier off-chain, then `approveSupplier(commitment)` | An opaque Merkle leaf. No name. |
| 2 | Regulator | Accredits a data logger or QA lab: `approveAttestor(commitment of its P-256 key)` | An opaque Merkle leaf |
| 3 | **Attestor** (logger / lab), off-chain | Signs `attestationDigest(lotHash, supplierCommitment, validUntil, report)` with **ECDSA P-256**, the curve used by common hardware secure elements | Nothing |
| 4 | Supplier | `certifyBatch(lotRef)`: one ZK proof, see below | lot hash, hiding QA commitment, unlinkable owner tag, policy version, epoch, expiry |
| 5 | Buyer / customs | `isCertified(lotRef)`: active, not expired, not from a revoked epoch | Nothing new |
| 6 | Supplier (optional) | `discloseBatchReport(lotRef)`: publish one lot's report, proven to open the stored commitment | That one report |
| 7 | Regulator | `recallBatch`, `rotateSupplierSet`, `rotateAttestorSet`, `updatePolicy`, two-step `proposeRegulator`/`acceptRegulator` | status / epoch / policy |

**What `certifyBatch` proves in zero knowledge:**
1. *The caller is an approved supplier.* It shows Merkle membership of `H(secretKey)` against the supplier tree; the leaf index never leaves the machine.
2. *An accredited attestor signed this exact lot's report for this exact supplier.* It shows Merkle membership of the attestor key, plus **`secp256r1EcdsaVerify` inside the circuit**. Editing a reading, extending the expiry, replaying another lot's signature or stealing another supplier's attestation all break the signature.
3. *The report satisfies the public policy.* **Minutes out of range are computed in-circuit** from the 12-sample temperature series (`count(sample ∉ [min,max]) × interval`); defects are checked against the defect limit; and `blockTimeLt(validUntil)` checks the report hasn't expired.
4. *Anonymity.* The approved set has at least `minSuppliers` members, so a proof never hides inside a set of one.

### Midnight integration and the dual-ledger model

```
 PRIVATE (each party's machine)                         PUBLIC (contract ledger)
 ┌──────────────────────────────────────────┐          ┌────────────────────────────────────────────┐
 │ supplierSecretKey / regulatorSecretKey   │          │ regulator (key hash), pendingRegulator     │
 │ lots[lotHash] = { report (12 samples,    │   ZK     │ policy: min/max °C, max minutes, max bps,  │
 │   interval, defects), salt, validUntil,  │ ───────▶ │   minSuppliers, policyVersion              │
 │   attestorKey (P-256), ECDSA signature } │  proof   │ epoch, minAcceptedEpoch                    │
 │ Merkle paths (computed from public trees)│          │ approvedSuppliers : HistoricMerkleTree<10> │
 └──────────────────────────────────────────┘          │ approvedAttestors : HistoricMerkleTree<6>  │
        ▲ witnesses.ts (10 witnesses)                   │ certificates : Map<lotHash, Certificate>   │
        │                                               │ disclosedReports, counters                 │
 Attestor (off-chain): P-256 key in hardware,           └────────────────────────────────────────────┘
 signs (lot, supplier, expiry, report) — attestor.ts
```

* Every ledger write of witness-derived data goes through an explicit `disclose()`; the compiler enforces it, so the privacy boundary is readable from the source.
* `HistoricMerkleTree.checkRoot` lets a proof use any past root, so approvals don't race in-flight proofs. Revocation (`resetToDefault()` plus a new epoch) clears the history too, which the test *revoked supplier holding a STALE pre-rotation Merkle path* checks.
* `persistentCommit` gives hiding QA commitments; `persistentHash` keys, tags and lot hashes are domain-separated.

### Circuits

| Circuit | Guards | Prover key |
|---|---|---|
| `certifyBatch(lotRef)` | not certified · anonymity set ≥ minSuppliers · supplier membership · attestor membership · **ECDSA P-256 verify** · not expired · computed excursion ≤ policy · defects ≤ policy | **229 MB** |
| `discloseBatchReport(lotRef)` | exists · owner tag matches · report opens the commitment | 22 MB |
| `approveSupplier`, `approveAttestor`, `updatePolicy`, `recallBatch`, `rotateSupplierSet`, `rotateAttestorSet`, `proposeRegulator`, `acceptRegulator`, `isCertified` | regulator / proposed-successor key; band not empty; lot exists | 11 MB each |

The 229 MB key is the cost of verifying a P-256 signature in-circuit; `certifyBatch` needs a proof server (local Docker or hosted). That is fine for a supplier back office, but not practical in a browser today.

## Quality assurance

`npm test` executes the compiled contract (`contract/src/managed/sourceseal/contract/index.js`) through `@midnight-ntwrk/compact-runtime`, using a multi-actor simulator with a separate private state per actor, one shared public ledger, and a controllable block clock.

| Suite | What it covers |
|---|---|
| Access control | every regulator-only circuit rejects an impostor; suppliers can't act as regulator; empty temperature band refused |
| Certification & policy | happy path; computed excursion (60 min rejected, exactly 30 min accepted); freezing; defects; policy change and versioning; no double certification |
| Hardware attestation | unaccredited attestor; forged and stolen attestor paths; tampered readings / defects / expiry; random signature; key–signature mismatch; **anti-squatting**; cross-lot replay |
| Expiry | expired attestation refused; certificate stops verifying after `validUntil` |
| Revocation | revoked supplier refused; **stale pre-rotation path refused**; `invalidatePast`; attestor key rotation |
| Regulator handover | propose/accept; old key loses power; wrong key / no proposal refused |
| Disclosure & recall | only the producer discloses; only the original report; recall; recall can't be washed by re-certifying |
| Privacy | walks the **entire** public state; no secret key, attestor key, signature, salt or undisclosed reading appears; a positive control proves the scanner works; owner tags unlinkable; commitments hiding |
| Malicious clients | forged Merkle paths and stolen paths rejected by the circuit, not by client code |
| Property-based (fast-check) | in-circuit excursion = independent reference model on 500 random reports; `certifyBatch` accepts **iff** the reference model says compliant (40 full circuit runs) |
| Browser e2e (Playwright) | guided tour: both attacks rejected *by the signature check*; policy and expiry; rendered public ledger contains no supplier names; live Preview read |

Also: `npm run check:asserts` (17/17 asserts triggered by a test) and `npm run test:coverage` (100% of lines in `attestor.ts`, `simulator.ts`, `witnesses.ts`). CI runs all of it on every push.

## Web demo

[sourceseal-midnight-v2.vercel.app](https://sourceseal-midnight-v2.vercel.app) has four roles (regulator · data logger · supplier · buyer). Every button executes a compiled Compact circuit in the browser via the WebAssembly runtime, and attestor signatures are real P-256 signatures. Click **▶ 60-second guided tour** to see certification, two attacks rejected by the circuit, a policy failure, an unaccredited logger and expiry.

The **🛰️ Live on Midnight Preview** card queries Midnight's public Preview indexer **from the browser**, deserializes the on-chain `ContractState` with `compact-runtime`, and decodes it with the compiled contract's own `ledger()`. Buyers can verify a lot against the real chain with no wallet and no backend.

## On-chain status

* **v1** (the Wave 3 submission) is deployed on Midnight Preview at `4b37d66afa378476ac61a40ffdb2146b38bf63f663150b66594ef4b9aefefe02`. It has a 6-transaction lifecycle with real proofs (tx hashes and blocks are in [`deployments/preview.json`](deployments/preview.json)). Note that this deployment has **one** approved supplier, so its anonymity set is 1; v2's `minSuppliers` exists to prevent exactly that.
* **v2 is live on Midnight Preview** at `cd1a71ac6e9a1eca66328c27ba0849addeb8f93ac91dc797891fdb4522e4fa70`. The lifecycle ran with real proofs: deploy → 7 verifier-key inserts → approveSupplier ×2 → approveAttestor → certifyBatch (in-circuit ECDSA P-256) → discloseBatchReport → certifyBatch → recallBatch. Every tx hash and block is in [`deployments/preview-v2.json`](deployments/preview-v2.json), and `npm run verify:preview` decodes the state ([output](deployments/verify-output.txt)). The web demo's live panel reads it in the browser.
* **Why the verifier-key inserts:** deploying all 11 circuits in one transaction writes about 32 KB, which is 64% of Preview's 50 KB per-block write budget, and the node rejects it ("Transaction would exhaust the block limits"). `deploy/core-contract.ts` deploys 4 core circuits (29%), then adds the other 7 keys with `VerifierKeyInsert` maintenance transactions signed by the deployer's maintenance authority.
* **Why Preview, not Preprod:** Midnight decommissioned its public Preprod indexer (9 Oct 2026) and RPC (18 Nov 2026). Preprod is now only reachable through Blockfrost with a per-project token. Preview keeps free public endpoints, so anyone can reproduce and verify this deployment without an account. The deploy script only reads endpoints from `deploy/config.ts`, so moving to Preprod means changing endpoint configuration, not code.
* To redeploy: fund a wallet (`npm run wallet:preview`), start a proof server (`docker run -p 6300:6300 midnightntwrk/proof-server:9.0.2`), and run `npm run deploy:preview` (idempotent).

## Honest limitations

See [THREAT_MODEL.md § known leaks](docs/THREAT_MODEL.md#known-leaks-and-residual-risks-not-solved-stated-plainly). In short:
* Transaction metadata (fee-paying wallet, timing) can link a supplier's lots unless it uses fresh wallets or a shared relayer.
* The report is a fixed 12-sample series. Production loggers should sign a device-computed summary or a Merkle root of the full log.
* Revocation is O(remaining suppliers).
* The regulator is a single key. A threshold or multisig is next.
* Tests run the compiled circuits in the runtime simulator. Real proofs are exercised by the deploy script.
* There is no pilot or paying customer yet; [`docs/VALIDATION.md`](docs/VALIDATION.md) lists what has to be learned and how.

## Roadmap

1. Logger-computed summaries signed in secure elements (direct integration with a data-logger vendor's export format).
2. A shared submission relayer so fee payment and timing don't link lots.
3. Threshold regulator and multi-regulator, per-region policies.
4. Customer discovery with GDP-certified 3PLs and cold-chain logger vendors, then a pilot with one certification body and 3–5 suppliers. The model is a per-certificate fee for issuers, with free verification for buyers.

## Market

Target users are certification bodies, contract manufacturers, GDP-certified logistics providers and pharma/food distributors that already run audits and temperature monitoring. Serialization and traceability rules (US DSCSA, the EU Falsified Medicines Directive) and EU Good Distribution Practice already require lot-level traceability and temperature control. The blocker for shared verification is supplier confidentiality, and that is the gap SourceSeal closes. See [`docs/VALIDATION.md`](docs/VALIDATION.md) for the adoption plan and open questions.

## Repository layout

```
contract/
  src/sourceseal.compact        Compact contract (11 proof circuits)
  src/attestor.ts               P-256 attestor: key, digest signing, report encoding
  src/witnesses.ts              10 private-state witnesses
  src/simulator.ts              multi-actor simulator with block clock over the compiled contract
  src/test/                     contract tests, property tests, helpers (state walker)
  scripts/check-asserts.mjs     fails if any contract assert is untested
  deploy/                       Preview wallet, deploy (v2 lifecycle), live verifier
  src/managed/sourceseal/       compiler output (keys git-ignored); sourceseal-v1/ decodes the v1 deployment
web/
  index.html, src/engine.ts     four-role demo (compiled contract in the browser)
  src/chain.ts                  live Midnight Preview reader (indexer → ContractState → ledger())
  e2e/                          Playwright end-to-end tests
docs/  THREAT_MODEL.md · CHANGES.md · VALIDATION.md · SUBMISSION.md · VIDEO_SCRIPT.md · deck · screenshots
```

## Licence

Apache License 2.0, see [LICENSE](LICENSE). Built on Midnight with Compact, `@midnight-ntwrk/compact-runtime` and `@noble/curves`. #midnightntwrk
