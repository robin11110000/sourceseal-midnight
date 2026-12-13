# SourceSeal v2: demo video script (about 3 minutes)

Record with the Windows Snipping Tool (Win+Shift+R) or OBS. Have http://localhost:8787 (`npm run demo`) or the Vercel URL open, plus a terminal in the repo. Click **Reset** first.

**0:00–0:20 · Problem (deck slide 2)**
"Vaccine and food buyers must check every lot came from an audited supplier and stayed cold. Today that means handing over supplier names and raw sensor logs, or trusting a PDF. SourceSeal proves both, without revealing either."

**0:20–0:50 · What's new: the logger signs, the circuit checks (contract on screen, `certifyBatch`)**
"The supplier can't just claim its numbers any more. An accredited data logger signs the lot's temperature series with a P-256 key, the curve hardware secure elements use. The circuit verifies that ECDSA signature inside the zero-knowledge proof, counts the minutes out of range itself, and checks the logger is accredited, all without revealing which supplier or which logger."

**0:50–1:50 · Guided tour (click ▶ 60-second guided tour and narrate as rows appear in Circuit activity)**
- "The regulator approves three suppliers and one logger. Only commitments go public."
- "The logger signs lot 0001 for Nordic; Nordic certifies it; the buyer verifies it. ✅"
- "Now Nordic edits its readings after signing: rejected, signature invalid. Andes steals Nordic's attestation to grab the lot first: rejected, because the signature is bound to the producer."
- "Lot 0003 had one hot hour: 60 minutes out of range, computed inside the circuit, rejected. Lot 0004 was signed by an unaccredited logger: rejected."
- "Thirty-one days later, the certificate has expired."

**1:50–2:15 · Public vs private (scroll to the two panels)**
"Public: hashes, an unlinkable owner tag, policy, epoch, expiry. Private: keys, readings, signatures. Our test suite walks the entire public state to prove no secret ever lands there."

**2:15–2:35 · Live chain (scroll to 🛰️ Live on Midnight Preview, click Verify on Preview)**
"This card reads the deployed contract from Midnight's public Preview indexer, right in the browser. No backend, no wallet. A customs officer verifies a lot against the real chain."

**2:35–2:50 · Evidence (terminal)**
Run `npm test` then `npm run check:asserts`: "45 tests against the compiled circuits, including property tests against an independent model, and every single assert in the contract is triggered by a test."

**2:50–3:00 · Close (deck last slide)**
"What's next: logger-vendor integration, a shared relayer for metadata privacy, and discovery calls with GDP-certified logistics providers. We have no pilot yet, and we say so in the repo."
