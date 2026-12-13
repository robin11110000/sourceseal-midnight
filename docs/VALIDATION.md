# Commercial validation: what we know, what we don't, and how we'll find out

**Status: pre-customer.** SourceSeal has no pilot, letter of intent, paying user or interviewed customer yet. This page states the hypotheses and the plan to test them. Nothing here should be read as traction.

## Who has the pain (hypothesis)

| Segment | Why they might pay | Why they might not |
|---|---|---|
| **GDP-certified 3PLs / cold-chain logistics providers** | They already run calibrated loggers on every shipment and must show temperature compliance to many clients; a verifiable certificate that does not leak client names could be a differentiator | They may be satisfied with existing customer portals |
| **Data-logger / cold-chain monitoring vendors** (the attestors) | A signed, privacy-preserving export is a feature they could resell; they already operate device keys | Adding on-chain signing to firmware or a cloud export is a product decision on their side |
| **Certification bodies / auditors** (the regulator role) | Instant revocation and recall without a manual certificate database | Slow-moving, regulated buyers; long sales cycles |
| **Contract manufacturers supplying several competing brands** | Prove compliance to each brand without revealing which other brands they make for | Small number of large deals |

## The riskiest assumptions, in order

1. **Confidentiality is a real blocker.** Do buyers and suppliers actually refuse to share supplier identity and raw temperature logs, or is that a solved problem under NDA? *If false, SourceSeal is a solution looking for a problem.*
2. **Attestors will sign.** Will at least one logger vendor or lab sign exports with a key that we can register? *Without this, the core v2 guarantee doesn't exist in practice.*
3. **Someone pays per certificate.** Is the issuer (supplier or 3PL) willing to pay a per-certificate fee when buyers verify for free?
4. **Lot-level verification is the right unit.** Or do buyers want shipment-level or pallet-level certificates?

## Plan (next 6 weeks)

| Week | Activity | Success signal |
|---|---|---|
| 1–2 | 15 discovery calls: 6 cold-chain QA / GDP managers (3PLs, distributors), 4 logger vendors, 3 auditors, 2 contract manufacturers. Script below. | ≥ 5 independently describe supplier/temperature-data confidentiality as a blocker, unprompted |
| 2–3 | Ask two logger vendors for a sample signed export format; map it to `QaReport` | One vendor shares an export spec or test device key |
| 3–4 | Build an importer: vendor export → attested `QaReport` → `certifyBatch` on Preview | One real (anonymised) logger file certified on Preview |
| 4–6 | Pilot proposal to one GDP-certified 3PL: their loggers as attestors, 3–5 of their clients as suppliers, one buyer verifying | Signed letter of intent for a pilot |

## Discovery call script (no pitching for the first 20 minutes)

1. Walk me through the last time a buyer or auditor asked you to prove a shipment stayed in range. What did you send them?
2. What do you **not** want the receiving party to see in that data? Why?
3. Have you ever refused, or been refused, a data request because of confidentiality? What happened next?
4. How do you handle a temperature excursion that is discovered after delivery? Who needs to be told, and how fast?
5. How do you revoke a certificate or approval today? How long does it take to propagate?
6. *(Only now)* show the 60-second demo. What would have to be true for you to try this on ten real shipments?

## Outreach template (to be personalised; send from the founder's own account)

> Subject: 20 minutes on cold-chain compliance evidence?
>
> Hi {name}, I'm building a way for suppliers and logistics providers to prove a lot stayed within its temperature range and came from an audited site, signed by the logger itself, **without** sharing supplier names or raw sensor logs with the receiving party. I'm not selling anything yet. I'm trying to learn how {company} handles compliance evidence today and where confidentiality gets in the way. Would you have 20 minutes in the next two weeks?

## Pricing hypothesis (to test, not a claim)

* The issuer (supplier or 3PL) pays per certificate; verification is free for buyers and customs.
* Attestors (logger vendors) get a revenue share for every certificate that uses their signature.
* Certification bodies pay a flat annual fee for the regulator role (approval, revocation, recall).

## Regulatory context (why the timing is plausible)

* **US DSCSA** requires interoperable, electronic, package-level tracing of prescription drugs between trading partners.
* **EU Falsified Medicines Directive** (2011/62/EU) and its safety-features delegated regulation require unique identifiers and verification of medicine packs.
* **EU Good Distribution Practice** guidelines (2013/C 343/01) require temperature-controlled storage and transport to be monitored and documented.

None of these regulations require or endorse zero-knowledge proofs. The opportunity is that the evidence they already require is commercially sensitive, which makes sharing it a bottleneck.
