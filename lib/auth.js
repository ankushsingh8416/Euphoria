import jwt from "jsonwebtoken";
import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

export const ADMIN_COOKIE = "admin_token";

// Admin session = httpOnly cookie set by /api/otp after a verified OTP.
export function isAdmin(req) {
  const token = req.cookies.get(ADMIN_COOKIE)?.value;
  if (!token || !process.env.JWT_SECRET) return false;
  try {
    return jwt.verify(token, process.env.JWT_SECRET).isAdmin === true;
  } catch {
    return false;
  }
}

// Customer session from next-auth: { id, email, name } or null.
export const getUser = (req) => getToken({ req, secret: process.env.NEXTAUTH_SECRET });

export const unauthorized = () => NextResponse.json({ error: "Unauthorized" }, { status: 401 });
