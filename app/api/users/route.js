import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";
import { isAdmin, unauthorized } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function GET(req) {
  if (!(await isAdmin(req))) return unauthorized();
  try {
    await dbConnect();
    return NextResponse.json(await User.find().select("-password").lean());
  } catch (error) {
    console.error("Error in GET /api/users:", error);
    return NextResponse.json({ error: "Error retrieving users" }, { status: 500 });
  }
}
