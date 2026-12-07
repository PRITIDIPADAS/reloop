# RE:LOOP — The Demand-First Circularity Network

> **Your school may be buying what another classroom is throwing away. RE:LOOP finds the match before the purchase order.**

Waste is often a matching failure. Useful materials sit idle in one room while another room buys replacements. RE:LOOP connects those two sides before surplus becomes disposal and before demand becomes a new purchase.

## The big shift: start with demand, not bins

Conventional recycling tools usually begin when an item is already waste. RE:LOOP begins earlier. A school or community group posts a real need; **Demand Radar** searches available surplus and proposes explainable matches. A proposed match is not counted as impact until a recovery task confirms the hand-off.

## What the prototype does

- **Demand Radar:** deterministic, explainable supply-to-need matching using category, shared item terms, quantity coverage and location cues.
- **SecondLife Exchange:** publish reusable materials and request items from the community.
- **SortSense:** practical sorting guidance for common material streams, with preparation and contamination notes.
- **LitterSignal:** structured litter reports that can become cleanup tasks.
- **Recovery Routes:** track pickup and hand-off tasks, including partial transfers.
- **Impact Ledger:** record completed quantities and export activity data as CSV.

## The demo's proof points

The seeded demo illustrates three distinct cases: an exact match, a partial fulfilment that leaves the need open, and a transfer that leaves residual supply available. The matcher is a transparent heuristic, not an AI model. The included activity and impact figures are illustrative demo data, not measured community outcomes.

## Run locally

No build step or external dependency is required.

```bash
python -m http.server 4173
```

Open http://localhost:4173.

Run the checks:

```bash
node --check src/app.js
node tests/smoke.cjs
```

## Project documentation

See `HACKATHON_SUBMISSION.md` and the `docs/` directory for the product strategy, architecture, data model, pilot plan, risks, roadmap and demo script.

## Scope and integrity

This is a functional browser prototype using local browser storage and seeded examples. It does not currently connect to real municipal services, recyclers, school procurement systems or external pickup providers. It makes no verified carbon-savings claim. For a real pilot, quantities, recipients, hand-offs and any avoided-purchase estimates must be confirmed with participating institutions.

## Track

**Waste and Recycling** — reduce avoidable disposal, improve sorting and make material reuse operational.

Made by **PRITIDIPA DAS**.
