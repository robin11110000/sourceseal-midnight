# What changed: v1 (Wave 3 submission, 30 Nov 2026) → v2

v1 is the version submitted for Wave 3 (commit `f50cf46`) and deployed on Midnight Preview at `4b37d66a…fe02`. v2 is everything below. Each change answers a specific weakness of v1.

| v1 weakness | v2 change | Evidence |
|---|---|---|
| QA values were **self-reported**: the proof only showed that the supplier *claimed* compliance | An accredited data logger / QA lab signs the report with **ECDSA P-256**, and `certifyBatch` verifies the signature **inside the circuit** (`secp256r1EcdsaVerify`). New `approveAttestor`, attestor Merkle tree, `attestor.ts` | tests *edits a reading after signing*, *understates its defect rate*, *random signature*, *UNaccredited attestor* |
| "Cold chain" was two pre-computed integers | 12-sample temperature series; **minutes out of range computed in-circuit** against a public temperature band | *1 hot hourly sample*, *boundary*, *freezing*; property test vs an independent model |
| **Lot squatting**: any approved supplier could pre-certify any public batch id first | The signed digest binds lot + producing supplier; certificates are keyed by `lotHash` | *ANTI-SQUATTING*, *replayed for another lot* |
| No supplier **revocation** (append-only tree) | `rotateSupplierSet` / `rotateAttestorSet` (tree reset + new epoch), optional `invalidatePast` via `minAcceptedEpoch` | *revoked supplier*, *STALE pre-rotation Merkle path*, *compromised attestor key* |
| Certificates never **expired** | Attested `validUntil`, enforced with `blockTimeLt` at certification and verification | *already-expired attestation*, *stops verifying once its validity window has passed* |
| Single regulator key, no rotation | Two-step `proposeRegulator` / `acceptRegulator` | *two-step propose/accept…* |
| **Anonymity set of 1** possible (the v1 Preview deployment has exactly one supplier) | `minSuppliers` policy; certification refused while the set is too small | *certification is refused while fewer than minSuppliers…* |
| The "full public-state privacy scan" test serialized a WebAssembly pointer with `JSON.stringify` and **checked nothing** | A real walker over every cell, map entry and Merkle root, plus a positive control | *positive control…*, *no secret key, attestor key, signature, salt or raw reading…* |
| No threat model | [`THREAT_MODEL.md`](THREAT_MODEL.md): 10 guarantees, each mapped to its circuit check and test; 10 known leaks stated plainly | — |
| v1 deployment had 6 transactions and one supplier | **v2 deployed on Preview** (`cd1a71ac…`): 4 core circuits + 7 verifier-key inserts (block write limit), 2 suppliers, 1 accredited logger, certify with in-circuit ECDSA, disclose, recall | `deployments/preview-v2.json`, `npm run verify:preview` |
| Frontend not connected to the chain | Browser reads the **live Preview contract** from the public indexer and verifies lots against it (no backend, no wallet) | Playwright test *live panel reads the deployed contract…* |
| Demo showed only the happy path | Four roles incl. the data logger; one-click attacks; revocation; time travel for expiry; 60-second guided tour | Playwright test *guided tour…* (asserts the attacks are stopped by the signature check) |
| 19 tests, no browser tests, no coverage | 45 tests on the compiled circuits (43 scenario + 2 property-based with fast-check); 3 Playwright e2e tests; coverage; CI check that **every contract assert is triggered by a test** (17/17); CI check that committed compiler output matches the source | `docs/test-output.txt`, `.github/workflows/ci.yml` |
| 6 circuits | 11 circuits | `contract/src/managed/sourceseal/compiler/contract-info.json` |

## Numbers

| | v1 | v2 |
|---|---|---|
| Proof circuits | 6 | 11 |
| Witnesses | 5 | 10 |
| Contract tests | 19 | 45 (43 scenario + 2 property-based) |
| Browser e2e tests | 0 | 3 |
| Contract asserts triggered by a test | not measured | 17 / 17 |
| `certifyBatch` prover key | ~11 MB | 229 MB (in-circuit ECDSA P-256) |

## Not done yet (and why)

* ~~v2 not deployed~~ **Done:** v2 is live on Preview at `cd1a71ac6e9a1eca66328c27ba0849addeb8f93ac91dc797891fdb4522e4fa70` (16 transactions, see `deployments/preview-v2.json`).
* **No pilot or customer evidence.** Nothing in this repository claims traction. [`VALIDATION.md`](VALIDATION.md) lists the open questions and the plan to answer them.
