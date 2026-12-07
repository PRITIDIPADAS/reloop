const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'src/app.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const boundary = source.indexOf('// Navigation and global actions');
assert.notEqual(boundary, -1, 'App logic boundary should exist');

// Evaluate only pure data and domain helpers before DOM event wiring.
const harness = new Function('localStorage', `${source.slice(0, boundary)}\nreturn { state, findMaterial, currentTotals, safeText, scoreNeedMatch, findMatchesForNeed, applyDemandTransfer };`);
const app = harness({ getItem: () => null, setItem: () => {} });

const lookups = new Map([
  ['notebook', 'School supplies'],
  ['plastic bottle', 'Plastic containers'],
  ['battery', 'Batteries'],
  ['glass bottle', 'Glass'],
  ['old uniform', 'Clothes & textiles'],
  ['laptop', 'Electronics'],
  ['leaves', 'Food scraps'],
  ['unrecognised material', null]
]);
for (const [query, expected] of lookups) {
  assert.equal(app.findMaterial(query)?.name ?? null, expected, `SortSense lookup: ${query}`);
}

assert.deepEqual(app.currentTotals(), {
  weight: 128.4,
  rehomed: 246,
  reports: 18,
  routesDone: 12,
  openTasks: 7,
  available: 8
});
assert.equal(app.safeText('<script>"x"</script>'), '&lt;script&gt;&quot;x&quot;&lt;/script&gt;');

// The seeded demands must match useful items, not generic category-only listings.
const [geometryNeed, booksNeed, paperNeed] = app.state.needs;
const geometryMatches = app.findMatchesForNeed(geometryNeed);
const booksMatches = app.findMatchesForNeed(booksNeed);
const paperMatches = app.findMatchesForNeed(paperNeed);
assert.equal(geometryMatches[0].listing.title, 'Geometry box sets');
assert.equal(booksMatches[0].listing.title, 'Class 8 science books');
assert.equal(paperMatches[0].listing.title, 'A3 drawing paper');
assert.ok(geometryMatches[0].match.score >= 80 && geometryMatches[0].match.score <= 100);
assert.equal(app.scoreNeedMatch({ category: 'Books', title: 'Paperback story collection', description: 'Fiction stories', quantity: 8, status: 'available' }, booksNeed), null,
  'Generic book category overlap alone must not create a match');
assert.equal(app.scoreNeedMatch({ category: 'School supplies', title: 'Unused stationery bundle', description: 'Pens and pencils', quantity: 5, status: 'available' }, paperNeed), null,
  'Generic supply terms alone must not create a match');

// Partial transfer: the need stays open when supply cannot cover the full request.
const partialListing = { quantity: 4, weight: 2, status: 'reserved' };
const partialNeed = { quantity: 10, fulfilledQuantity: 0, unitCost: 30, status: 'Match proposed' };
const partial = app.applyDemandTransfer(partialListing, partialNeed, 4, 2);
assert.equal(partial.moved, 4);
assert.equal(partialListing.status, 'completed');
assert.equal(partialNeed.fulfilledQuantity, 4);
assert.equal(partialNeed.status, 'Open');
assert.equal(partial.remainingNeed, 6);
assert.equal(partial.estimatedReplacementValue, 120);

// Residual stock remains available when a listing is larger than the need.
const residualListing = { quantity: 10, weight: 5, status: 'reserved' };
const completeNeed = { quantity: 4, fulfilledQuantity: 0, unitCost: 50, status: 'Match proposed' };
const residual = app.applyDemandTransfer(residualListing, completeNeed, 4, 2);
assert.equal(residualListing.quantity, 6);
assert.equal(residualListing.weight, 3);
assert.equal(residualListing.status, 'available');
assert.equal(completeNeed.status, 'Fulfilled');
assert.equal(residual.estimatedReplacementValue, 200);

// The seeded judge demo covers exact, insufficient and surplus supply cases.
const geometry = app.state.listings.find(item => item.id === 'i1');
const geometryListing = { ...geometry, status: 'reserved' };
const geometryDemand = { ...geometryNeed, status: 'Match proposed', fulfilledQuantity: 0 };
const exact = app.applyDemandTransfer(geometryListing, geometryDemand, 4, 1.2);
assert.equal(exact.needStatus, 'Fulfilled');
assert.equal(geometryListing.status, 'completed');

const science = app.state.listings.find(item => item.id === 'i2');
const scienceNeed = booksNeed;
const scienceListing = { ...science, status: 'reserved' };
const scienceDemand = { ...scienceNeed, status: 'Match proposed', fulfilledQuantity: 0 };
const insufficient = app.applyDemandTransfer(scienceListing, scienceDemand, 6, 3.6);
assert.equal(insufficient.needStatus, 'Open');
assert.equal(insufficient.remainingNeed, 2);
assert.equal(scienceDemand.fulfilledQuantity, 6);

const paper = app.state.listings.find(item => item.id === 'i4');
const paperDemandNeed = paperNeed;
const paperListing = { ...paper, status: 'reserved' };
const paperDemand = { ...paperDemandNeed, status: 'Match proposed', fulfilledQuantity: 0 };
const excess = app.applyDemandTransfer(paperListing, paperDemand, 2, 1);
assert.equal(excess.needStatus, 'Fulfilled');
assert.equal(paperListing.quantity, 1);
assert.equal(paperListing.status, 'available');
assert.equal(paperListing.weight, 0.5);

// The new feature is present in the actual page and navigable from the sidebar.
for (const id of ['page-demand', 'demand-board', 'need-form', 'demand-intercept-value', 'ledger-replacement']) {
  assert.ok(html.includes(`id="${id}"`), `Missing demand-first UI element: ${id}`);
}
assert.ok(html.includes('data-page="demand"'), 'Demand Radar navigation must be present');

console.log('RE:LOOP domain and smoke tests passed.');
