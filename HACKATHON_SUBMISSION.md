# RE:LOOP — The Demand-First Circularity Network

> **A bin is where a useful object ends up when the systems around it fail to match it with its next user. RE:LOOP tries to make that match before the bin — and before the purchase order.**

## Elevator pitch

**RE:LOOP is a demand-first circularity network that matches real school and community needs with existing surplus before new purchases happen, then tracks partial transfers through hand-off tasks so reuse becomes measurable rather than merely promised.**

## About the project

RE:LOOP is a circular-economy operating system prototype for schools and communities. It addresses a quiet contradiction: one group can have useful materials sitting idle while another group buys the same things because the two sides cannot see each other.

Most waste platforms begin when someone is ready to throw something away. RE:LOOP begins earlier, with a need. A department posts what it actually requires; Demand Radar searches the available supply shelf and suggests explainable matches. A coordinator can propose a hand-off, a receiving-side completion action records the transfer, and the remaining quantity on both sides is updated. If no safe reuse match exists, the wider platform still supports sorting guidance, community listings, litter reports and recovery tasks.

The idea is simple but important: **before asking how to recycle an item, ask whether it needed to become waste at all.**

## Inspiration

I kept returning to a frustrating possibility: a school could be purchasing geometry sets, books or drawing paper at the same time that usable versions of those items are sitting unused somewhere else in the community. The materials exist. The need exists. What is missing is the connection between them.

That made me question the way many recycling tools frame the problem. They focus on the moment an item becomes waste: identify it, sort it, collect it. Those steps matter, but they happen late in the object's journey. For items that are still useful, the better intervention may be to prevent disposal and avoid a replacement purchase in the first place.

I wanted to build something that does not only tell people to recycle more. I wanted a system that helps a real receiver find a real item, coordinates the practical hand-off, and distinguishes a suggested match from a completed reuse outcome. That became RE:LOOP.

## What it does

RE:LOOP connects six workflows in one interface:

- **Demand Radar — the procurement intercept.** A school, department or community group posts a specific need. The matching engine searches available surplus, ranks compatible listings and shows why each match appears. It handles both insufficient supply and surplus stock instead of treating an exchange as all-or-nothing.
- **SecondLife Exchange — the material shelf.** Users can browse available books, stationery, containers and other reusable items, filter listings and publish surplus with its condition, quantity and a public hand-off area.
- **SortSense — the next-route guide.** A searchable material guide provides practical first-step advice, preparation notes and safety caveats. It does not pretend that local recycling rules are identical everywhere.
- **LitterSignal — community observation.** Users can log a public litter hotspot with its area, waste type, approximate scale and description. The prototype stores the report locally; it does not dispatch a cleanup team.
- **Recovery Routes — the last mile.** Proposed matches become tasks with a source, destination, quantity and status. The demo can mark a hand-off complete to simulate receiving-side confirmation.
- **Impact Ledger — the record.** Completed activities update the local ledger, which can be exported as CSV. It separates completed actions from open tasks and labels replacement value as an estimate.

### The signature workflow

1. **Publish a need.** A group records what it needs, the quantity, category, destination area and an optional estimated replacement value per unit.
2. **Search existing supply.** Demand Radar checks available listings and ranks category-compatible items with distinctive shared terms, quantity coverage and a location cue.
3. **Inspect the reason.** The score is visible and explainable; it is not presented as artificial intelligence or a probability of success.
4. **Propose a hand-off.** The proposed quantity is reserved and a linked Recovery Route task is created. At this point, it is still only a proposal.
5. **Record what actually moved.** Completing the task updates the received quantity, reduces the available listing, returns unused stock to the shelf and leaves any unfilled need open.
6. **Audit the activity.** The completed action enters the Impact Ledger. The optional replacement-value estimate is calculated only for units transferred in the demo, but it is not proof that a purchase was cancelled.

### Why the seeded demo has three different cases

The demo intentionally contains three matching edge cases, not just three cards that look alike:

- **Exact fulfilment:** four geometry sets are available for a need of four.
- **Partial fulfilment:** six science books are available for a need of eight. Completing the transfer leaves two units still needed.
- **Residual supply:** three drawing-paper packs are available for a need of two. Completing the transfer leaves one pack available for another match.

These examples demonstrate that the matching workflow handles the quantity on both sides of a transfer.

## How I built it

I built RE:LOOP as a responsive, self-contained web application using semantic HTML, custom CSS and vanilla JavaScript. It runs without a framework, build step, API key or third-party runtime dependency. The interface is split into seven navigable workspaces: Overview, SortSense, SecondLife Exchange, Demand Radar, LitterSignal, Recovery Routes and Impact Ledger.

For the prototype, browser `localStorage` persists listings, needs, reports, routes and ledger entries on the current device. A service worker caches the static app shell after its first successful visit on localhost or HTTPS. The Impact Ledger can export its records as a CSV file.

The core engineering work is the link between demand, supply and the route lifecycle. Demand Radar uses a deterministic, inspectable heuristic:

\[
S = C + T + Q + A
\]

where category compatibility contributes up to 40 points, distinctive shared item terms up to 35, quantity coverage up to 20, and a shared location cue up to 5. A category match alone is not enough: at least one distinctive shared term is required. The score is a ranking aid, not a probability, an AI model or proof that the item is suitable. A human coordinator still needs to check condition, specifications, permission and transport feasibility.

The matching logic is connected to the recovery task. When a transfer is completed in the demo, the app bounds the moved quantity by available stock and remaining demand, reduces the listing's quantity and weight proportionally, records the fulfilled amount and reopens a partially filled need. The source code also includes dependency-free smoke tests for material lookup, seeded matches, rejection of generic-only matches, partial fulfilment, residual supply and the key Demand Radar interface elements.

## Challenges I ran into

**A proposed match is not a successful reuse.** An attractive match card does not prove that an item changed hands. I separated open needs, proposed matches and completed routes, and linked the ledger update to route completion. In a real deployment, this simulated confirmation would need to be replaced by an authenticated receiver confirmation and an auditable receipt.

**Quantity is not binary.** A group may need eight books when only six are available, or need two packs when a donor has three. I had to make the state transition update both sides correctly: what was received, what remains needed and what stock can still be offered.

**Matching by category is too shallow.** Two listings can both be labelled “school supplies” and still be completely different items. I added a distinctive-term overlap requirement and made the reasons visible. This improves relevance without pretending the score understands every condition or specification.

**Environmental claims are easy to exaggerate.** A listed item is not recovered weight; a completed transfer is not automatically a cancelled purchase; and weight alone is not a carbon calculation. I labelled seeded figures as illustrative, kept the replacement value explicitly estimated and avoided inventing emissions savings.

**Safety has to be built into the workflow.** Batteries and electronics should not be routed like ordinary paper or books. SortSense includes specialist-route cautions, LitterSignal asks users to report rather than handle hazardous waste, and the listing forms discourage posting private addresses or personal contact information.

## Accomplishments that I am proud of

- I moved the core idea upstream from waste sorting to **demand-first reuse before procurement**.
- I built an interactive end-to-end workflow from need publication through match, recovery task and ledger entry.
- I made matching explainable, with visible score components and shared terms rather than an unsupported “AI-powered” label.
- I implemented quantity-aware transfers, including both unmet demand and residual stock.
- I brought exchange listings, sorting guidance, litter reporting, recovery routes and impact records into one coherent interface.
- I added local persistence, app-shell caching, CSV export and automated smoke tests so the project can be explored as a prototype rather than only described in a pitch.

## What I learned

Circularity is not only a materials problem. It is also an information and coordination problem. A reusable item has no second life simply because someone lists it; it needs a suitable receiver, an agreed hand-off and a record of what actually happened.

I also learned that credibility is part of product design. It is tempting to put a large environmental number on a dashboard, but a useful system should show where each number came from and what it does not prove. A proposed match, a completed transfer, a measured weight and a verified procurement reduction are four different things. RE:LOOP keeps those distinctions visible because an environmental product should be accountable for its claims.

## What's next

The next step is a small, controlled pilot with one school or college, a few participating departments and one authorised reuse partner. The pilot would begin with common, non-hazardous items such as books, notebooks, geometry sets, uniforms and art supplies. Before collecting data, partners would agree on item-condition rules, safeguarding, public hand-off locations and who is allowed to confirm a transfer.

After that, I would move the prototype from browser-only storage to a secure backend with organisation accounts, role-based permissions, server-side validation, an auditable event history and partner-confirmed receipts. I would add multilingual and low-bandwidth workflows, local collection-rule configuration and optional integrations with approved reuse or recycling partners. Any procurement integration would be designed to surface a candidate replacement, not silently cancel an order.

The pilot would measure need-fulfilment rate, time to first match, match-to-hand-off conversion, partial fulfilment, condition rejection, repeat participation and partner-confirmed weight. Financial savings would be reported only when purchasing records show that an actual planned purchase was reduced or cancelled. Carbon estimates would require a documented methodology and locally appropriate factors.

## Prototype scope and honesty note

This submission is a working front-end prototype, not a live municipal or procurement service. Its records are stored in the current browser, and its seeded totals are illustrative demo data. The app does not currently provide user accounts, cloud synchronisation, real messaging, a live map, municipal dispatch, recycler integrations, payment processing, automatic purchase-order cancellation, computer vision or independent receipt verification. Demand Radar is a deterministic heuristic, not a machine-learning model. A button that completes a route simulates a confirmation for demonstration; a real pilot would need partner verification and evidence.

**RE:LOOP does not ask people to recycle harder after waste has been created. It asks the system to match better before waste is created.**
