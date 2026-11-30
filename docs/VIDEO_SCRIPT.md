# SourceSeal: demo video script (about 3 minutes)

Record the screen with the Windows Snipping Tool (Win+Shift+R) or OBS. Start with `npm run demo` running and http://localhost:8787 open. Click **Reset demo** first.

**0:00–0:20 · Problem (show slide 2 of the deck)**
"Pharma and food buyers must check that every batch comes from an audited supplier and stayed cold. Today that means sharing supplier names and raw QA logs. SourceSeal proves both facts with zero-knowledge proofs on Midnight, without revealing either."

**0:20–0:45 · Contract (show `contract/src/sourceseal.compact` in an editor)**
"This is one Compact contract. Approved suppliers are commitments in a HistoricMerkleTree. certifyBatch proves membership and checks the QA report against the public policy. Every public write is an explicit disclose()." Then show the terminal running `npm test`: "19 tests against the compiled circuits, including malicious clients with forged Merkle paths."

**0:45–1:15 · Regulator**
Click **Approve** for Nordic Vaccines AB and for Andes Cold Foods. "The regulator only adds an opaque commitment. The public ledger shows two leaves and a root, and no names."

**1:15–1:55 · Supplier**
Act as Nordic Vaccines AB with batch LOT-NV-0001, 12 min, 20 bps. Click **Record QA privately** and point at the private-state panel: "these numbers stay on the supplier's machine." Click **Certify (ZK proof)** and point at the public ledger: "only a commitment and an unlinkable owner tag were published."
Then switch to Andes, batch LOT-AC-0043, 95 min, then Record, then Certify: "the policy check fails inside the circuit, so it's rejected."
Switch to Shadow Pharma (not audited), batch LOT-SH-0001, 0 and 0, then Record, then Certify: "perfect numbers, but not an approved supplier, so it's rejected."

**1:55–2:20 · Buyer and selective disclosure**
Buyer verifies LOT-NV-0001 ✅: "the buyer learns that an approved supplier certified it, not who."
As Nordic, click **Selectively disclose** for LOT-NV-0001: "for an investigation, the producer can reveal one batch's report, and the circuit proves it matches the original commitment."

**2:20–2:40 · Recall**
Regulator recalls LOT-NV-0001, then the buyer verifies again ⛔: "the regulator recalls a batch without learning who made it."

**2:40–3:00 · Wrap-up (deck slide 8)**
"Built in Wave 3: the contract, the simulator, 19 tests, and this three-role demo. It's also deployed on Midnight Preview with a real six-transaction lifecycle. Next: signed IoT data-logger attestations, and a pilot with a cold-chain certification body."
