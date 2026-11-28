// Hybrid recommender: content similarity to the shopper's seed products
// (viewed / in cart / current page) + "bought together" counts from paid orders
// + overall popularity. Pure function so it can be tested without a database.
// ponytail: scores the whole catalog in memory per request — fine for a few
// thousand products; precompute item-item scores in a job if the catalog grows past that.

const id = (x) => String(x);

function similarity(a, b) {
  let s = 0;
  if (a.category && a.category === b.category) s += 3;
  if (a.page && a.page === b.page) s += 2;
  if (a.brand && a.brand === b.brand) s += 1;
  if (a.color && a.color === b.color) s += 1;
  if (a.price > 0 && b.price > 0) {
    s += 2 * (1 - Math.min(1, Math.abs(a.price - b.price) / Math.max(a.price, b.price)));
  }
  return s;
}

/**
 * @param {object} p
 * @param {Array} p.products   catalog: { _id, category, page, brand, color, price, newArrivals, createdAt }
 * @param {string[]} p.seedIds products the shopper engaged with, most relevant first
 * @param {string[]} p.excludeIds products never to return (e.g. already in cart)
 * @param {string[][]} p.orders product ids per paid order
 * @param {number} p.limit
 * @returns {{ strategy: "personalized" | "trending", items: Array }}
 */
export function recommend({ products, seedIds = [], excludeIds = [], orders = [], limit = 8 }) {
  const byId = new Map(products.map((p) => [id(p._id), p]));
  const seeds = [...new Set(seedIds.map(id))].filter((s) => byId.has(s));
  const seedSet = new Set(seeds);
  const skip = new Set([...seeds, ...excludeIds.map(id)]);

  const popularity = new Map();
  const together = new Map();
  for (const order of orders) {
    const ids = [...new Set(order.map(id))];
    const hasSeed = ids.some((x) => seedSet.has(x));
    for (const x of ids) {
      popularity.set(x, (popularity.get(x) || 0) + 1);
      if (hasSeed && !seedSet.has(x)) together.set(x, (together.get(x) || 0) + 1);
    }
  }
  const maxPop = Math.max(1, ...popularity.values());
  const maxTogether = Math.max(1, ...together.values());

  const scored = [];
  for (const p of products) {
    const pid = id(p._id);
    if (skip.has(pid)) continue;
    let score = 0;
    // Earlier seeds weigh more (current product > last viewed > older history).
    seeds.forEach((s, i) => (score += similarity(byId.get(s), p) * 0.8 ** i));
    score += 4 * ((together.get(pid) || 0) / maxTogether);
    score += 1.5 * ((popularity.get(pid) || 0) / maxPop);
    if (p.newArrivals) score += 0.5;
    scored.push({ p, score, created: new Date(p.createdAt || 0).getTime() });
  }

  scored.sort((a, b) => b.score - a.score || b.created - a.created);
  return {
    strategy: seeds.length ? "personalized" : "trending",
    items: scored.slice(0, limit).map((s) => s.p),
  };
}
