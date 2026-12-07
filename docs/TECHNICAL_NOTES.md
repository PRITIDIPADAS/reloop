# Technical Notes

## Runtime

- Static HTML, CSS and vanilla JavaScript.
- No bundler, dependency install, API key or external runtime dependency.
- Local `localStorage` state schema version 2.
- Service worker cache `reloop-shell-v2` for the static app shell.
- Client-side CSV export.

## Project structure

```text
reloop-prototype/
├── index.html
├── src/
│   ├── app.js
│   └── styles.css
├── assets/icon.svg
├── docs/
│   ├── ARCHITECTURE.md
│   ├── DATA_MODEL.md
│   ├── DEMO_SCRIPT.md
│   ├── PILOT_AND_MEASUREMENT.md
│   ├── PRODUCT_STRATEGY.md
│   ├── RISK_AND_SAFETY.md
│   └── ROADMAP.md
├── tests/smoke.cjs
├── service-worker.js
├── manifest.webmanifest
└── HACKATHON_SUBMISSION.md
```

## State model

The main state contains `listings`, `needs`, `reports`, `routes`, `activity`, `ledger` and `baseline`. The baseline contains illustrative historical totals for the demo. The UI labels seeded figures as illustrative.

### Demand matching

`scoreNeedMatch(listing, need)` requires:

- both records exist;
- listing status is `available`;
- need status is `Open`;
- exact category match;
- at least one distinctive shared token.

Score factors are category (40), shared terms (up to 35), quantity coverage (up to 20) and location cue (up to 5). The UI exposes the factors and shared terms. This is not a probability, classifier or AI model.

### Partial transfer invariant

`applyDemandTransfer(listing, need, quantity, transferredWeight)` changes both entities atomically in browser state:

- transferred quantity is bounded by available stock and remaining need;
- listing quantity and weight are reduced proportionally;
- untransferred supply returns to `available`;
- the need's fulfilled quantity increases;
- the need remains open until its requested quantity is met;
- estimated replacement value increases by transferred quantity × user-entered unit estimate.

The recovery task is the only intended transition that calls this helper. A listing request and a match proposal do not count as a completed need.

## Tests

Run:

```bash
node --check src/app.js
node tests/smoke.cjs
```

Smoke tests cover material lookup, seeded totals, escaping, seeded demand matches, rejection of generic-only matches, partial transfer behaviour, residual supply and required UI elements.

## Security and production work

This browser prototype has no authentication, tenant isolation or server-side validation. Do not use it to coordinate real transfers or store personal information. A production design needs a secured API, organisation roles, moderation, event history, evidence storage, partner confirmation, rate limiting, retention policy and input validation. See `ARCHITECTURE.md` and `RISK_AND_SAFETY.md`.
