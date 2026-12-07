# RE:LOOP — The Demand-First Circularity Network

> **A bin is where a useful object ends up when the systems around it fail to match it with its next user.**
>
> RE:LOOP makes that match before the bin — and before the purchase order.

**Waste is often a matching failure.** A useful item can become waste when the person who has it cannot find the person who needs it. Meanwhile, another classroom, school or community group may buy the same thing because it cannot see the surplus nearby.

RE:LOOP is a demand-first circularity operating system for schools and communities. It connects real needs to idle materials, proposes explainable matches, coordinates a hand-off and keeps an activity record. Materials without a reuse match can still move through repair, recycling or specialist recovery routes.

**Hackathon track:** Waste and Recycling — reduce litter, improve waste sorting, and help communities reuse school supplies and other materials.

## Why this is different

Most recycling tools start at the bin. RE:LOOP starts **before the bin — and before the purchase order**.

The signature feature is **Demand Radar**, a supply-to-need matching engine. A school posts what it needs. RE:LOOP searches available community stock and explains each proposed match using category compatibility, shared item terms, quantity coverage and a location cue. The match is not counted as a successful reuse until the receiving side completes the hand-off in Recovery Routes.

That one design choice changes the question from “How much did we recycle?” to “Could we have avoided buying or discarding this in the first place?”

**The elevator pitch:** RE:LOOP is a demand-first circularity network that matches real school and community needs with existing surplus before new purchases happen, then tracks partial transfers through hand-off tasks so reuse becomes measurable rather than merely promised.

## The system

| Module | Purpose | Working prototype behaviour |
|---|---|---|
| **Demand Radar** | Make demand visible before procurement | Post a need, rank compatible surplus and explain match scores; support partial fulfilment; track estimated replacement value only after hand-off completion. |
| **SecondLife Exchange** | Surface idle materials | Search and filter available listings, publish surplus and request items. |
| **SortSense** | Improve first-step sorting decisions | Search a curated material guide for route suggestions, preparation steps and safety caveats. |
| **LitterSignal** | Turn observations into assessable reports | Submit a hotspot report with area, waste type, estimated scale and a safety acknowledgement. |
| **Recovery Routes** | Coordinate the last mile | Track queued and in-progress tasks; complete a route to record the hand-off and update linked supply and demand. |
| **Impact Ledger** | Make claims auditable | Show activity, entered weight and estimated purchase replacement value; export records to CSV. |

## Demo: try the signature loop

1. Open **Demand Radar**. The sample board includes needs for geometry sets, Class 8 science books and drawing paper.
2. Notice that each need has a ranked supply suggestion and a transparent score. For example, the geometry-set match is based on the exact category plus the shared distinctive term “geometry” and quantity coverage.
3. Notice the three seeded edge cases: geometry sets can cover the need exactly; six science books can partially cover an eight-book need; three drawing-paper packs can cover a two-pack need with one pack left over.
4. Select **Propose hand-off** on one of them. The supply is reserved and a linked task appears in **Recovery Routes**. It is still only a proposal.
5. Open **Recovery Routes** and complete that task to simulate the receiving organisation confirming the transfer.
6. Return to **Demand Radar**. Fulfilled quantity and estimated replacement value update only after completion. A partially met need stays open; unused stock returns to availability.
6. Open **Impact Ledger** and export the CSV audit trail.

Also try SortSense with `battery`, SecondLife Exchange by publishing a listing, and LitterSignal with a sample report from a safe public area.

## Run locally

No package installation, API key or external service is required.

```bash
# Option A — Python
python -m http.server 4173

# Option B — use the included launcher
# Windows: double-click RUN-LOCAL.bat
# macOS / Linux: ./run-local.sh
```

Open [http://localhost:4173](http://localhost:4173).

Run the dependency-free tests:

```bash
node tests/smoke.cjs
```

The app is a static PWA-style prototype. The service worker caches the app shell after the first successful load on localhost or HTTPS. User-created demo records are stored in the current browser using `localStorage`.

## What is real in this prototype — and what is not

**Implemented:** a responsive multi-module interface, local persistence, curated sorting rules, searchable listings, demand creation, deterministic match scoring, partial match quantity handling, linked recovery tasks, hand-off state transitions, litter-report capture, CSV export and offline app-shell caching.

**Not connected:** accounts, cloud synchronisation, real messages, a live map, municipal dispatch, verified recycler integrations, a payment or procurement system, computer vision, external identity verification, or production evidence capture. Seeded values are clearly labelled illustrative demo data. The match score is a transparent heuristic, not an AI model or a probability of success. An entered unit cost is an estimate, not proof of money saved. The browser-only completion button simulates a receiving confirmation; it is not an independently verified receipt.

## Architecture at a glance

```text
                 NEEDS / PROCUREMENT REQUESTS
                              |
                              v
                       +--------------+
                       | Demand Radar |
                       +--------------+
                              |
                              | explainable match query
                              v
+-----------------+    +---------------------+    +------------------+
| SecondLife      |--->| Match + Route Queue |--->| Recovery Routes  |
| material supply |    +---------------------+    +------------------+
+-----------------+              |                         |
       |                         |                         | completed hand-off
       v                         v                         v
+---------------+        +----------------+        +------------------+
| SortSense     |        | Match reasons  |        | Impact Ledger    |
| route guidance|        | + partial qty  |        | CSV / audit view |
+---------------+        +----------------+        +------------------+
       ^                                                   ^
       |                                                   |
+---------------+                                          |
| LitterSignal  |------------------------------------------+
| safe reports  |
+---------------+

Prototype persistence: browser localStorage. No live backend is implied.
```

## Technology

- Semantic HTML, custom CSS and vanilla JavaScript.
- No third-party runtime dependencies or build step.
- Browser `localStorage` for local prototype data.
- Service worker for cached app-shell access after first load.
- Deterministic and inspectable matching rules.
- Client-side CSV export.
- Responsive layout, visible focus states and reduced-motion support.

## Next stage: prove it in one school

A credible pilot would begin with one school or college and one authorised reuse partner. It would map common supplies, run a small demand-and-surplus audit, agree safe hand-off points and compare matched needs with actual completed transfers. The pilot should measure fulfilment rate, time to match, condition rejection, repeat use and partner-confirmed weight. A school should not report avoided spending until a real need was filled and the original purchase was actually cancelled or reduced.

See [`HACKATHON_SUBMISSION.md`](HACKATHON_SUBMISSION.md), [`docs/PRODUCT_STRATEGY.md`](docs/PRODUCT_STRATEGY.md), [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md), [`docs/PILOT_AND_MEASUREMENT.md`](docs/PILOT_AND_MEASUREMENT.md), [`docs/RISK_AND_SAFETY.md`](docs/RISK_AND_SAFETY.md) and [`docs/DEMO_SCRIPT.md`](docs/DEMO_SCRIPT.md).

## License

MIT. See [`LICENSE`](LICENSE).
