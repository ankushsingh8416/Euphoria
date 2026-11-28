import { createHmac, timingSafeEqual } from "crypto";

export const PROMO_CODES = { royal15: 0.15 };
export const MAX_QTY = 10;

// Price an order from DB prices only; the client sends ids + quantities, never amounts.
// Returns { lines, total } or { error }.
export function priceOrder(products, items, promoCode) {
  if (!Array.isArray(items) || items.length === 0 || items.length > 50) {
    return { error: "Cart is empty or too large" };
  }
  const byId = new Map(products.map((p) => [String(p._id), p]));
  const lines = [];
  for (const { productId, quantity } of items) {
    const p = byId.get(String(productId));
    const qty = Number(quantity);
    if (!p) return { error: "A product in your cart is no longer available" };
    if (!Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return { error: "Invalid quantity" };
    lines.push({ productId: String(p._id), title: p.title, price: p.price, quantity: qty });
  }
  const subtotal = lines.reduce((s, l) => s + l.price * l.quantity, 0);
  const discount = PROMO_CODES[String(promoCode || "").trim().toLowerCase()] || 0;
  const total = Math.round(subtotal * (1 - discount) * 100) / 100;
  return { lines, total };
}

export function isValidSignature(orderId, paymentId, signature, secret) {
  if (!orderId || !paymentId || !signature || !secret) return false;
  const expected = createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected);
  const b = Buffer.from(String(signature));
  return a.length === b.length && timingSafeEqual(a, b);
}
