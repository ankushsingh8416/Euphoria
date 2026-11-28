import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";

const fail = (message, status = 400) => NextResponse.json({ message }, { status });

export async function POST(req) {
  try {
    const body = await req.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!name) return fail("Name is required");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("Enter a valid email");
    if (password.length < 8) return fail("Password must be at least 8 characters");

    await dbConnect();
    if (await User.exists({ email })) return fail("User already exists");

    const user = await User.create({ name, email, password: await bcrypt.hash(password, 10) });
    return NextResponse.json(
      { message: "User created successfully", user: { _id: user._id, name, email } },
      { status: 201 }
    );
  } catch (error) {
    console.error("Signup error:", error);
    return fail("Something went wrong. Please try again.", 500);
  }
}
