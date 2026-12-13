# SourceSeal threat model

This document states what SourceSeal v2 guarantees, against whom, and what it does **not** protect. Every "enforced" claim points to the circuit check that enforces it and the test that attacks it (`contract/src/test/sourceseal.test.ts`).

## Assets

| Asset | Owner | Why it matters |
|---|---|---|
| Which supplier produced a lot | supplier | Sourcing strategy, pricing power, competitor intelligence |
| Raw cold-chain readings and defect rates | supplier | Commercially sensitive quality data |
| The list of a supplier's lots / volumes | supplier | Production volumes and customers |
| Integrity of "this lot is compliant" | buyer, patient, regulator | Safety: a false certificate can put spoiled vaccines on the market |
| Regulator, supplier and attestor keys | each party | Whoever holds them can approve, certify or attest |

## Actors and trust assumptions

| Actor | Trusted for | Not trusted for |
|---|---|---|
| Regulator / certification body | Auditing suppliers and accrediting attestors off-chain; setting a sensible policy | Learning which supplier made a lot (it never sees that on-chain) |
| Attestor (data logger / QA lab) | Measuring honestly and keeping its P-256 key in hardware | Anything on-chain; its key can be revoked |
| Supplier | Nothing. Every claim it makes is checked by the circuit | — |
| Buyer / customs | Nothing | — |
| Midnight network | Correct execution of verified transactions; ledger integrity | Confidentiality of anything written to public state |

## Guarantees enforced by the circuit

| # | Guarantee | Enforced by (`sourceseal.compact`) | Attacked in test |
|---|---|---|---|
| G1 | Only an audited supplier can certify | Merkle membership: `spath.leaf == cm` and `approvedSuppliers.checkRoot(...)` | *forged supplier Merkle path*, *stolen path of another supplier*, *unaudited supplier* |
| G2 | Readings and defect rate cannot be invented by the supplier | `secp256r1EcdsaVerify(digest, sig, apk)` over `attestationDigest(lot, supplier, validUntil, report)` | *edits a reading after signing*, *understates its defect rate*, *random signature*, *signature from a different key* |
| G3 | Only accredited attestors count | Attestor Merkle membership: `apath.leaf == acm`, `approvedAttestors.checkRoot(...)` | *UNaccredited attestor*, *forged attestor path*, *stolen path of another accredited attestor* |
| G4 | No lot squatting: an approved supplier cannot certify someone else's lot | The signed digest includes the producer's `supplierCommitment`; certificates are keyed by `lotHash`; `!certificates.member(lot)` | *ANTI-SQUATTING*, *replayed for another lot* |
| G5 | The policy is computed, not asserted | `excursionMinutes(report, minTemp, maxTemp)` counts out-of-band samples in-circuit | *1 hot hourly sample*, *boundary*, *freezing*, property test (500 random reports vs an independent reference model; 40 full certify runs) |
| G6 | Stale data cannot be certified; certificates expire | `blockTimeLt(validUntil)` in `certifyBatch` and `isCertified`; `validUntil` is signed | *already-expired attestation*, *stops verifying once its validity window has passed*, *extending the validity window* |
| G7 | Revocation works, including against stale Merkle paths | `resetToDefault()` on the trees + epoch counter; `minAcceptedEpoch` | *revoked supplier*, *STALE pre-rotation Merkle path*, *invalidatePast*, *compromised attestor key* |
| G8 | Regulator authority can move without lock-out | `proposeRegulator` / `acceptRegulator` (successor must prove its key) | *two-step propose/accept*, *accept fails without a proposal…* |
| G9 | Only the producer can disclose a lot, and only the original report | `ownerTag(sk, lot)` match and `qaCommitment(report, salt)` match | *another supplier cannot disclose*, *cannot disclose a different report* |
| G10 | A recall cannot be washed by re-certifying | Certificates are never deleted; `!certificates.member(lot)` | *recalled lot cannot be re-certified* |

`node contract/scripts/check-asserts.mjs` (run in CI) fails the build if any `assert` in the contract is not triggered by at least one test.

## What is public, by design

Regulator key **hash**; policy; trust epoch; Merkle roots and leaf **counts** of approved suppliers and attestors; per lot: `lotHash`, a hiding `qaCommitment`, an `ownerTag` unlinkable across lots, policy version, epoch, `validUntil`, status; and any report the producer chose to disclose.

The privacy test walks the **entire** serialized public state (every cell, map key and value, and Merkle root) and asserts that no supplier secret key, attestor public key, ECDSA signature, salt or undisclosed reading appears. A positive control asserts that the scanner does find the regulator key hash, so the scan cannot pass vacuously. (The v1 version of this test serialized a WebAssembly handle with `JSON.stringify` and therefore checked nothing; that is fixed.)

## Known leaks and residual risks (not solved, stated plainly)

1. **Anonymity set size.** A certificate hides the producer only among the currently approved suppliers. With one approved supplier, there is no privacy at all. The v1 deployment on Preview had exactly one. *Mitigation in v2:* `minSuppliers` policy; `certifyBatch` refuses while `supplierCount < minSuppliers`. A real deployment should use far more than 2.
2. **Transaction metadata.** The proof hides the supplier, but the transaction is still submitted by some wallet and paid for in DUST. If a supplier always submits from the same wallet, its lots become linkable by the fee payer, and timing (for example "approved at 10:00, first certificate at 10:01") narrows the set further. *Not mitigated in code.* Operational mitigations: a fresh wallet per submission, or submission through a relayer shared by many suppliers; batching certifications.
3. **Lot-reference guessability.** `lotHash` is a hash of a public lot reference (for example GTIN + lot number). Anyone who guesses a lot reference can check whether it is certified, which reveals that the lot exists. It does not reveal who produced it. Lot numbers that are already printed on packaging are public anyway.
4. **The attestor sees the supplier.** The logger or lab signs for a specific `supplierCommitment` and knows its customer. This is the same trust relationship as today's paper certificates. The chain learns nothing about it.
5. **Attestor honesty and sensor placement.** The signature proves that an accredited device or lab vouched for the numbers. It does not prove the device was physically next to the vaccines. That is an accreditation and audit problem, the same as today. Mitigation: revoke compromised attestors (G7), and keep attestor keys in secure elements.
6. **12-sample resolution.** The report is a fixed 12-sample series. Real loggers record thousands of samples. Production needs the logger (or the lab's LIMS) to sign a summary *it computed* (min, max, minutes out of range), or a Merkle root of the full series with the circuit spot-checking samples. The current design proves the mechanism, not the final data format.
7. **Revocation is O(number of suppliers).** Rotation re-inserts every remaining supplier, one transaction each. That is fine for tens to hundreds of suppliers per regulator, but not for millions.
8. **Regulator key compromise.** A stolen regulator key can approve rogue suppliers. The two-step handover prevents lock-out, not theft. Production should put the regulator role behind a multi-signature or threshold scheme.
9. **Proving cost.** `certifyBatch` has a ~229 MB prover key because it verifies ECDSA P-256 in-circuit. It needs a proof server (local Docker or hosted). In-browser proving of this circuit is not practical today.
10. **Simulator vs. network.** The 45 contract tests run the compiled circuits in `compact-runtime`, which executes the same constraints but does not generate proofs. On-chain behaviour is exercised by `npm run deploy:preview` (real proofs) and read back by `npm run verify:preview`.

## Out of scope

Denial of service against Midnight itself; physical theft or tampering with goods after certification; legal recognition of ZK certificates by a specific regulator.
