// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "crypto";
import { priceOrder, isValidSignature } from "./payments.js";

const products = [
  { _id: "a", title: "A", price: 1000 },
  { _id: "b", title: "B", price: 333.33 },
];

test("total comes from DB prices, promo applied server-side", () => {
  const r = priceOrder(products, [{ productId: "a", quantity: 2 }, { productId: "b", quantity: 1, price: 1 }], "ROYAL15");
  assert.equal(r.total, Math.round(2333.33 * 0.85 * 100) / 100);
  assert.equal(r.lines[1].price, 333.33); // client-sent price ignored
});

test("rejects unknown products, bad quantities, empty carts", () => {
  assert.ok(priceOrder(products, [{ productId: "zzz", quantity: 1 }]).error);
  assert.ok(priceOrder(products, [{ productId: "a", quantity: 0 }]).error);
  assert.ok(priceOrder(products, [{ productId: "a", quantity: 1.5 }]).error);
  assert.ok(priceOrder(products, [{ productId: "a", quantity: 11 }]).error);
  assert.ok(priceOrder(products, []).error);
});

test("signature check accepts Razorpay's HMAC and rejects tampering", () => {
  const sig = createHmac("sha256", "s3cret").update("order_1|pay_1").digest("hex");
  assert.equal(isValidSignature("order_1", "pay_1", sig, "s3cret"), true);
  assert.equal(isValidSignature("order_1", "pay_2", sig, "s3cret"), false);
  assert.equal(isValidSignature("order_1", "pay_1", "short", "s3cret"), false);
  assert.equal(isValidSignature("order_1", "pay_1", sig, undefined), false);
});
