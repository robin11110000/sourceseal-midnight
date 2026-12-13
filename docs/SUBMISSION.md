# AKINDO submission text (copy and paste)

**Product name:** SourceSeal

**Tagline:** Hardware-attested, private supply-chain certification on Midnight. Prove a lot came from an audited supplier and that an accredited cold-chain logger signed an in-range temperature record, without revealing the supplier or the readings.

## What it does

A regulator accredits suppliers and cold-chain data loggers by commitment only. A logger signs each lot's temperature series with an ECDSA P-256 key. The supplier submits one zero-knowledge proof (`certifyBatch`) that:

1. it is an approved supplier (Merkle membership, identity hidden);
2. an accredited logger signed this lot's report for this supplier (ECDSA P-256 verified **inside the circuit**);
3. the minutes out of range, **computed in-circuit** from the series, and the defect rate meet the public policy, and the attestation has not expired;
4. the approved set is large enough to hide in (`minSuppliers`).

Buyers and customs verify by lot number, with no wallet, including against the live contract on Midnight Preview straight from the browser. The producer can selectively disclose one lot's report. The regulator can recall a lot, revoke suppliers or loggers (epoch rotation), and hand over its key in two steps.

## The problem it solves

Buyers of vaccines, pharma and food must verify the supplier and the cold chain of every lot. Today that means exposing supplier identities and raw sensor logs, or trusting forgeable PDF certificates that are hard to recall. Shared ledgers stall because nobody will publish their supplier list.

## Progress / what changed since the previous submission

See `docs/CHANGES.md` for the full table. Each item fixes a weakness of the earlier version:

- **No more self-reported data:** an accredited logger's P-256 signature is verified in-circuit.
- **Real cold-chain check:** 12-sample series, excursion minutes computed in-circuit.
- **Anti-squatting:** attestations are bound to lot and producer.
- **Revocation** of suppliers and loggers by epoch rotation, including stale-path protection.
- **Expiry** with block time.
- **Two-step regulator handover.**
- **Minimum anonymity set.** The previous Preview deployment had one supplier.
- **Fixed a vacuous privacy test** that serialized a WebAssembly pointer. It is now a full public-state walk with a positive control.
- **Threat model** (`docs/THREAT_MODEL.md`): 10 guarantees mapped to circuit checks and tests; 10 known leaks stated plainly.
- **Frontend:** four roles, one-click attacks, revocation, time travel, a 60-second guided tour, and a **live read of the deployed contract from Midnight's public Preview indexer in the browser**.
- **QA:**
  - 45 tests on the compiled circuits (43 scenario + 2 property-based with fast-check);
  - 3 Playwright end-to-end tests;
  - a CI check that all 17 contract asserts are triggered by a test;
  - a CI check that the committed compiler output matches the source (the compiler is deterministic);
  - coverage.
- 6 → 11 proof circuits (compiler 0.36.1).

## Honest status

- **v2 is live on Midnight Preview** at `cd1a71ac6e9a1eca66328c27ba0849addeb8f93ac91dc797891fdb4522e4fa70`: 16 transactions with real proofs, including certification with in-circuit ECDSA P-256, disclosure and recall (`deployments/preview-v2.json`). The deploy uses 4 core circuits plus 7 verifier-key insert transactions, because all 11 keys in one transaction exceed Preview's per-block write budget.
- `certifyBatch` has a 229 MB prover key because of in-circuit ECDSA, so it needs a proof server.
- There's no pilot or customer yet. `docs/VALIDATION.md` holds the discovery plan and the riskiest assumptions.

## Technologies

Compact (compiler 0.36.1), Midnight compact-runtime and midnight-js, ECDSA P-256 (`@noble/curves`), TypeScript, Vitest + fast-check, Playwright, Vite + WebAssembly, Docker proof server, GitHub Actions, Vercel.

**Links:** Live demo https://sourceseal-midnight-v2.vercel.app · GitHub https://github.com/robin11110000/sourceseal-midnight · Deck `docs/SourceSeal-deck.pdf` · Demo video: (YouTube link)
