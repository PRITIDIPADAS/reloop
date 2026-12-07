# RE:LOOP — The Demand-First Circularity Network

> Your school may be buying what another classroom is throwing away. RE:LOOP finds the match before the purchase order.

**Waste is often a matching failure.** RE:LOOP connects real needs to idle materials before new purchasing or disposal, then coordinates recovery routes and records completed hand-offs.

The complete source code, prototype, tests and documentation are bundled in [`reloop-prototype.zip`](reloop-prototype.zip). This initial repository commit is being populated with the complete project structure.

## What makes it different

Most recycling tools start at the bin. RE:LOOP starts before the bin — and before the purchase order. Its Demand Radar matches school and community needs to available surplus using transparent category, item-term, quantity and location scoring. A proposed match does not count as successful reuse until its recovery task is completed.

## Modules

- Demand Radar: demand-first surplus matching and procurement interception.
- SecondLife Exchange: reuse listings and requests.
- SortSense: transparent material routing and safety guidance.
- LitterSignal: structured community litter reports.
- Recovery Routes: explicit hand-off tasks, including partial transfers.
- Impact Ledger: activity records and CSV export.

## Run locally

Extract the ZIP and run `python -m http.server 4173` in the project directory. Open `http://localhost:4173`. Run tests with `node tests/smoke.cjs`.

Seeded metrics are illustrative demo data. The matching engine is a deterministic heuristic, not AI. The current prototype uses browser storage and does not contact real recyclers, municipalities or procurement systems.

**Hackathon track:** Waste and Recycling.