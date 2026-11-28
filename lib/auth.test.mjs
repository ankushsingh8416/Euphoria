// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { isAdmin, signAdminToken } from "./auth.js";

const req = (token) => ({ cookies: { get: () => (token ? { value: token } : undefined) } });

test("admin cookie: valid token passes, tampered/missing/expired fail", async () => {
  process.env.JWT_SECRET = "s3cret";
  const token = await signAdminToken("a@b.c", 60);
  assert.equal(await isAdmin(req(token)), true);
  assert.equal(await isAdmin(req(token.slice(0, -2) + "xx")), false);
  assert.equal(await isAdmin(req()), false);
  assert.equal(await isAdmin(req(await signAdminToken("a@b.c", -10))), false);
  process.env.JWT_SECRET = "other";
  assert.equal(await isAdmin(req(token)), false);
});
