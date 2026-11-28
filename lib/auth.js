import { SignJWT, jwtVerify } from "jose";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server.js";

export const ADMIN_COOKIE = "admin_token";

// Admin session = httpOnly cookie set by /api/otp after a verified OTP.
// Async: callers must `await` it, or every request passes as admin.
export async function isAdmin(req) {
  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!token || !process.env.JWT_SECRET) return false;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    return payload.isAdmin === true;
  } catch {
    return false;
  }
}

export const signAdminToken = (email, seconds) =>
  new SignJWT({ email, isAdmin: true })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + seconds)
    .sign(secretKey());

const secretKey = () => new TextEncoder().encode(process.env.JWT_SECRET);

// Customer session from next-auth: { id, email, name } or null.
export const getUser = (req) => getToken({ req, secret: process.env.NEXTAUTH_SECRET });

export const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
