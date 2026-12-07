# RE:LOOP — Product and Prototype Plan

## 1. The thesis

**Waste is often a matching failure.** Useful supply and real demand can exist within the same school or neighbourhood without either side knowing about the other. An item becomes waste when there is no practical path to its next user; a need can become a purchase when available stock is invisible.

RE:LOOP is a **demand-first circularity network** for schools and communities. It starts with the need, searches existing supply, coordinates a hand-off and records what actually happened. It then helps route remaining materials to repair, recycling or specialist recovery.

## 2. The sharpest problem statement

Most recycling solutions intervene at the end of an object's life. RE:LOOP moves the intervention earlier: before a usable object is discarded and before a new one is purchased.

Schools are a useful first environment because many material categories recur, needs are often predictable, hand-off locations can be agreed and coordinators can validate both sides of a transaction. The product begins with books, stationery, geometry sets, uniforms, art materials, clean containers and cardboard. This is a product hypothesis to validate in a pilot, not a claim that every school has the same surplus or buying behaviour.

## 3. Signature innovation: Demand Radar

Demand Radar flips the traditional donation-board workflow:

1. An authorised group posts what it needs.
2. The platform searches visible surplus.
3. An explainable score prioritises compatible supply.
4. A coordinator proposes a hand-off.
5. A receiving-side confirmation closes the route.
6. The system updates fulfilled quantity and records an optional estimated replacement value.

The prototype score uses exact category match (40), distinctive shared terms (up to 35), quantity coverage (up to 20) and a shared location cue (up to 5). Generic category words alone cannot create a candidate. It is a deterministic ranking heuristic, not AI and not a probability.

Partial fulfilment is supported. A partial transfer deducts only the units moved, returns residual supply to availability and leaves the need open for the remaining quantity.

## 4. Connected product modules

### Demand Radar

Make demand visible before procurement. Create needs, rank candidate supplies, show match reasons and connect a proposed match to a recovery task. The estimated replacement value appears only after a linked hand-off is completed and is labelled as an estimate.

### SecondLife Exchange

Offer books, school supplies, uniforms, containers, packaging and materials for another use. Listings include a category, reported condition, quantity, approximate weight, description and public hand-off area.

### SortSense

Provide first-look material routing with preparation steps and safety notes. The prototype uses a curated keyword catalogue. It does not use image recognition or claim certified classification. Local collection rules supersede general guidance.

### LitterSignal

Capture public litter hotspots as reports for authorised assessment. The flow asks the reporter to confirm they are in a safe place and will not touch unknown or hazardous materials. In the prototype, reports stay in the current browser.

### Recovery Routes

Turn proposed matches and material movements into tasks. The prototype completion action simulates receiving confirmation. A production build must identify the confirming role and preserve route evidence.

### Impact Ledger

Keep a basic activity audit trail and CSV export. Entered weights, seeded figures, user estimates, partner-confirmed transfers and independent measurements should be separated in a production reporting model. The prototype does not calculate CO₂ reductions.

## 5. Users and jobs

- **School coordinator:** find surplus before approving a purchase request.
- **Teacher / department:** obtain usable learning materials for a class or event.
- **Student / household:** list suitable items without exposing private contact details.
- **Reuse partner:** receive suitable stock and confirm the transfer.
- **Community volunteer:** report a hotspot and wait for safe assessment.
- **Administrator:** see where needs remain unmet and where recovery routes are missing.

## 6. Prototype scope

The working front-end includes a responsive interface, local state persistence, demand posting, explainable matching, partial transfer logic, a searchable reuse shelf, material guidance, litter report capture, route management, CSV export and offline app-shell caching.

The prototype deliberately excludes production identity, shared cloud state, live messages, live maps, municipal dispatch, procurement integrations, verified recycling partner directories, computer vision, payments and audited impact measurement.

## 7. Pilot proposal

Begin with one school or college, a few participating departments and one authorised reuse partner. Agree item-condition rules, safety process and public hand-off locations. Audit a small set of common supplies, post real needs and record completed transfers. See `PILOT_AND_MEASUREMENT.md` for the 30-day test and metrics.

## 8. Trust and inclusion

- Keep private addresses, phone numbers and student names out of public listings.
- Use authorised representatives for institutional demand and transfer confirmation.
- Never ask an untrained person to handle hazardous, medical, sharp, chemical or unknown waste.
- Provide plain-language and locally reviewed sorting guidance.
- Support low-bandwidth and offline drafts in a future build.
- Keep proposed, reported, partner-confirmed and independently verified outcomes separate.

## 9. Why it fits Waste and Recycling

RE:LOOP prevents avoidable waste by extending the useful life of materials, helps people make better sorting decisions, turns litter observations into structured reports and connects remaining material to recovery pathways. Its differentiator is a demand-first matching workflow: **find the next user before looking for the next bin.**
