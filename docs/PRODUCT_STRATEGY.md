# Product Strategy — RE:LOOP

## Positioning

**Category:** Demand-first circularity infrastructure for schools and communities.

**Positioning statement:** For schools, campuses and neighbourhood groups that hold useful surplus while still purchasing or discarding materials, RE:LOOP is a coordination network that makes needs visible, matches compatible stock and tracks the transfer to its next destination.

**Core hook:** Your school may be buying what another classroom is throwing away.

**Product thesis:** Waste is often a matching failure. Useful supply and real demand exist in different places, systems and moments. RE:LOOP makes them visible to one another before disposal or procurement.

## The wedge: procurement before recycling

The initial target is not every material stream in every city. It is a contained, high-frequency environment where the same types of items recur: schools and colleges. Books, stationery, uniforms, learning aids, art materials, jars and clean packaging can have identifiable conditions, quantities, owners and receivers.

The first workflow is the **procurement intercept**:

1. An authorised group posts a specific need.
2. RE:LOOP searches stock that is already available.
3. A transparent score prioritises promising supply matches.
4. A coordinator proposes a hand-off.
5. The receiving group confirms the transfer.
6. The record distinguishes what was proposed from what was actually received.

This is more actionable than a general “give things away” board because it is anchored in a real requirement. A material is not merely available; it is useful to a known demand.

## User roles

| Role | Job to be done | Product capability |
|---|---|---|
| Student / household | Offer an item safely without publishing private details | Material listing and public hand-off area |
| Teacher / department coordinator | Find required supplies before buying new stock | Demand Radar and match proposal |
| School administrator | Understand recurring surplus and unmet demand | Demand overview and impact ledger |
| Reuse partner | Receive suitable items and record outcomes | Partner-confirmed route in a production build |
| Community volunteer | Flag a public hotspot without handling hazardous waste | LitterSignal |
| Waste/recycling operator | Receive materials that remain after reuse is considered | Verified recovery route integration (future) |

## Design principles

1. **Need before supply:** start with the receiving requirement, not only the donor inventory.
2. **Reuse before recycling:** preserve product utility where safe and suitable; do not force reuse when quality or safety fails.
3. **Explain every match:** disclose compatibility and scoring factors.
4. **Partial beats binary:** quantities can move in more than one hand-off.
5. **Proposal is not proof:** only a completed, receiving-side-confirmed transfer counts as fulfilled.
6. **No invented impact:** report source and confidence for every environmental or financial metric.
7. **Safety and privacy are product features:** no public private addresses or untrained hazardous-waste handling.
8. **Local rules win:** material guidance must defer to verified local collection rules.

## Matching engine specification

The prototype's deterministic ranking is deliberately small and inspectable:

- Exact category match is required: 40 points.
- Distinctive shared item terms contribute up to 35 points.
- Quantity coverage contributes up to 20 points.
- Shared location cue contributes up to 5 points.
- At least one distinctive shared term is required; generic words such as “books”, “paper”, “supplies” or “materials” alone do not produce a match.

The score is a ranking heuristic, not a probability or proof. It does not assess condition, exact specifications, safeguarding, transport feasibility or counterparty trust. A human coordinator must review those factors before hand-off.

## Primary success metric

**Verified need fulfilment rate:** number of needs fully met through partner-confirmed reuse hand-offs divided by the number of needs closed in the pilot period.

Supporting metrics:

- Time from need publication to first suitable match.
- Match acceptance rate.
- Partial fulfilment rate and average quantity coverage.
- Condition rejection rate.
- Percentage of proposed matches that become completed hand-offs.
- Residual supply successfully matched after a partial transfer.
- Repeat participation by receiving organisations and suppliers.
- User-entered replacement value versus independently confirmed purchase reduction (reported separately).

## What RE:LOOP is not

It is not a generic recycling bin locator, a social marketplace, a municipal dispatch system, a certified waste classifier, a carbon calculator or a procurement platform. It is a coordination layer that can connect to these systems later, with partner validation.
