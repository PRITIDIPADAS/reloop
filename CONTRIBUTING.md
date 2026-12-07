# Contributing

Thanks for taking an interest in RE:LOOP.

## Local setup

The current project is a static HTML/CSS/JavaScript application. Run `python -m http.server 4173` from the project root and open `http://localhost:4173`.

## Before submitting changes

- Run `node --check src/app.js`.
- Run `node tests/smoke.cjs`.
- Check the app at desktop and mobile widths.
- Test the complete demand → match → route → ledger flow.
- Test partial quantity handling and verify that residual supply remains available.
- Keep seeded/demo data visibly distinct from real measurements.
- Do not add claims of AI, verified impact, live integrations or financial savings unless implemented and evidenced.
- Preserve safe handling guidance and avoid collecting personal data that the workflow does not need.

## Project style

Prefer small, dependency-free changes. Keep matching logic deterministic and explainable. Update the relevant docs when behaviour, state transitions or measurement definitions change.
