// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { recommend } from "./recommend.js";

const P = (_id, category, page, price, extra = {}) => ({ _id, category, page, price, ...extra });
const catalog = [
  P("saree1", "Sarees", "Women", 10000),
  P("saree2", "Sarees", "Women", 11000),
  P("gown", "Gowns", "Women", 30000),
  P("ring", "Rings", "Jewelry", 20000),
  P("tee", "Casual", "Men", 1000, { newArrivals: true }),
];

test("similar items rank first and the seed itself is excluded", () => {
  const { strategy, items } = recommend({ products: catalog, seedIds: ["saree1"] });
  assert.equal(strategy, "personalized");
  assert.equal(items[0]._id, "saree2");
  assert.ok(!items.some((p) => p._id === "saree1"));
});

test("bought-together beats weak content similarity", () => {
  const orders = [["saree1", "ring"], ["saree1", "ring"], ["gown"]];
  const { items } = recommend({ products: catalog, seedIds: ["saree1"], orders, limit: 2 });
  assert.deepEqual(items.map((p) => p._id).sort(), ["ring", "saree2"]);
});

test("no seeds falls back to trending by order count", () => {
  const orders = [["gown"], ["gown"], ["ring"]];
  const { strategy, items } = recommend({ products: catalog, orders });
  assert.equal(strategy, "trending");
  assert.equal(items[0]._id, "gown");
});

test("excludeIds and unknown seeds are handled", () => {
  const { items } = recommend({ products: catalog, seedIds: ["nope", "saree1"], excludeIds: ["saree2"] });
  assert.ok(!items.some((p) => ["saree1", "saree2"].includes(p._id)));
  assert.equal(items.length, 3);
});
