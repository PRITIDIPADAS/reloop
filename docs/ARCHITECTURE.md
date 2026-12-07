# Architecture and Technical Design

## Current prototype architecture

The current app is a static browser application. It uses HTML for semantic structure, CSS for the responsive interface and vanilla JavaScript for state transitions. It has no backend, framework, package dependency or external service integration.

```mermaid
flowchart TD
    A[Coordinator or community member] --> UI[RE:LOOP web app]
    UI --> DR[Demand Radar]
    UI --> EX[SecondLife Exchange]
    UI --> SS[SortSense]
    UI --> LS[LitterSignal]
    DR --> MATCH[Explainable match engine]
    EX --> MATCH
    MATCH --> RR[Recovery Routes]
    LS --> LEDGER[Impact Ledger]
    RR --> LEDGER
    UI --> STORE[(Browser localStorage)]
    STORE --> UI
```

## Data flow: demand to confirmed reuse

```mermaid
sequenceDiagram
    participant C as Coordinator
    participant D as Demand Radar
    participant M as Match Engine
    participant S as Supply Listing
    participant R as Recovery Queue
    participant L as Impact Ledger
    C->>D: Publish need
    D->>M: Query open compatible supply
    M->>S: Rank category and term matches
    M-->>D: Return score and reasons
    C->>D: Propose a hand-off
    D->>R: Create linked recovery task
    D->>S: Reserve the proposed quantity
    R->>R: Receiving-side completion action
    R->>S: Deduct transferred units; release residual stock
    R->>D: Update fulfilled quantity and remaining need
    R->>L: Record completed action and estimate metadata
```

## Prototype matching score

For a supply listing `s` and open need `n`:

`score(s,n) = category(40) + terms(0..35) + quantity(0..20) + area(0..5)`

Constraints:

- Categories must match exactly.
- At least one distinctive token must overlap.
- Generic category words do not qualify as distinctive overlap.
- Quantity coverage uses the need's remaining quantity after previous completed partial transfers.
- Supply status must be `available`; need status must be `Open`.

The UI shows the score components and shared terms. It does not describe the score as AI, certainty or transaction likelihood.

## Lifecycle states

### Supply listing

`available → reserved → completed`

For a partial demand match, after route completion the listing returns to `available` with its remaining quantity and proportional remaining weight. An exchange reservation not tied to a demand task retains the original full-listing hand-off behaviour.

### Need

`Open → Match proposed → Fulfilled`

A completed partial transfer returns the need to `Open` with an updated `fulfilledQuantity`. The need becomes `Fulfilled` only when the received quantity reaches the requested quantity.

### Recovery task

`Queued | In progress → Completed`

In this demo, a user clicking “Mark complete” simulates a completion confirmation. In production, the receiver should confirm the quantity and condition, and the system should preserve evidence metadata and actor identity.

## Local persistence

State is saved under a versioned `localStorage` key. The browser is the only source of truth in the prototype. Clearing browser storage resets the demo. This is not multi-user shared state; different devices do not see each other's changes.

## Proposed production architecture

- PWA client with offline draft queue and conflict-safe sync.
- API service with authentication and organisation-scoped authorization.
- PostgreSQL relational store for organisations, needs, listings, routes, events and receipts.
- Object storage for consented item photos and proof documents.
- Background worker for match recomputation and notifications.
- Event log for auditable state transitions.
- Adapter layer for verified local collectors and school procurement systems.
- Role-based permissions for supplier, requester, coordinator, partner and auditor.

## Production security requirements

- Authentication and organisation membership verification.
- Row-level or equivalent tenant isolation.
- Rate limits, spam prevention and moderation for public reports/listings.
- Server-side validation of all quantities, weights and state transitions.
- No public display of home addresses or private phone numbers.
- Evidence access scoped to authorised parties.
- Data export and deletion processes.
- Audit events for changes to needs, listings, routes and partner confirmations.

## Current technical boundaries

No live backend, cloud identity, remote notification, map/geocoding, external API, machine-learning model, blockchain, procurement order, recycler integration or independent receipt verification is implemented. The current project intentionally avoids representing a mock UI as an integrated service.
