# AKINDO submission text (copy and paste)

**Product name:** SourceSeal

**Tagline:** Private supply-chain certification on Midnight. Prove a batch came from an audited supplier and passed cold-chain/QA thresholds, without revealing who made it or the raw QA data.

**Description**

Pharma, vaccine and food buyers must verify that every batch comes from an audited manufacturer and stayed within its cold chain. Today that requires sharing supplier identities and raw QA logs, or trusting forgeable PDF certificates. SourceSeal replaces both with zero-knowledge batch certificates on Midnight.

- A regulator approves suppliers by adding only an opaque commitment to a `HistoricMerkleTree`. No names go on-chain.
- A supplier's `certifyBatch` proof shows Merkle membership and that its private QA report (cold-chain excursion minutes, defect rate) meets the public, versioned policy.
- The ledger stores only a hiding QA commitment, an owner tag that can't be linked across batches, and a status.
- Buyers and customs call `isCertified`. The producer can selectively disclose one batch's report (proven to open the commitment). The regulator can recall a batch without learning who produced it.

**Progress in Wave 3 (new project)**

- Compact contract with 6 proof circuits, compiled with compactc 0.36.1 (language 0.28.0, runtime 0.21.0); witnesses and private state in TypeScript.
- A reusable multi-actor simulator over the compiled contract (separate private state per actor, one shared public ledger).
- 19 passing Vitest tests: happy path, policy enforcement, double certification, historic roots, unlinkability, a full public-state privacy scan, selective disclosure, recall, and malicious-client tests with forged Merkle paths and lying witnesses that are rejected by the circuit constraints.
- A three-role web demo (regulator, supplier, buyer) running the compiled contract, showing the public ledger and private state side by side.
- CI: installs Compact, compiles, typechecks, and runs the tests.
- **Deployed to Midnight Preview** (contract `4b37d66afa378476ac61a40ffdb2146b38bf63f663150b66594ef4b9aefefe02`) with a real on-chain lifecycle: deploy, approveSupplier, certifyBatch, discloseBatchReport, certifyBatch, recallBatch (tx hashes in `deployments/preview.json`; verify with `npm run verify:preview`).
- Honest scope: self-reported QA values until signed IoT data-logger attestations ship; the browser demo runs the compiled contract locally. Next: attestations, a Lace connector, and a pilot with a cold-chain certification body.

**Links:** Live demo: https://sourceseal-midnight.vercel.app · GitHub repo: https://github.com/robin11110000/sourceseal-midnight · Deck: `docs/SourceSeal-deck.pdf` · Demo video: (YouTube link)
