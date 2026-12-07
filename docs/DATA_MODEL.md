# Data Model — Prototype Entities

The prototype stores all entities in one versioned browser state object. The following describes the logical shape; it is not a production database migration.

## Listing

| Field | Meaning |
|---|---|
| `id` | Stable local listing identifier |
| `title`, `description` | Item name and useful condition/specification notes |
| `category` | Material category used by the matching rule |
| `quantity` | Units currently available |
| `weight` | Approximate aggregate weight in kg, when entered |
| `area` | Public hand-off area, not a private address |
| `condition` | Donor-reported condition |
| `status` | `available`, `reserved` or `completed` |

## Need

| Field | Meaning |
|---|---|
| `id` | Stable local need identifier |
| `title`, `description` | Requirement and acceptable specification |
| `category` | Exact category expected by matching |
| `quantity` | Total requested units |
| `fulfilledQuantity` | Units received through completed linked routes |
| `area` | Public destination / hand-off area |
| `priority` | User-declared operational priority |
| `unitCost` | Optional estimated replacement value per unit in BDT |
| `documentedReplacementValue` | Accumulated estimate for completed hand-offs; not verified spend reduction |
| `status` | `Open`, `Match proposed` or `Fulfilled` |

## Recovery task

A route links a supply listing to a need (where applicable), stores the public origin and destination, material, amount, status and transferred quantity. In a production system it should additionally store the authorised proposer, receiving confirmer, timestamps, evidence references, condition outcome and audit events.

## Ledger event

A ledger row records activity, pathway, entered weight, status, date and optional replacement-value estimate. Production events should be append-only or versioned so corrections are auditable instead of silently overwritten.

## Event integrity

The core invariant is:

> A need's fulfilled quantity can increase only from a completed route linked to that need.

For a partial transfer, listing quantity decreases by the transferred amount and the residual listing returns to `available`. The need remains `Open` until the requested quantity is met. The replacement-value estimate increases only by the completed quantity multiplied by the need's entered unit estimate.
