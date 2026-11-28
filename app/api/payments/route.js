import axios from "axios";
import { NextResponse } from "next/server";
import { isAdmin, unauthorized } from "@/lib/auth";

export async function GET(req) {
  if (!(await isAdmin(req))) return unauthorized();
  try {
    const { data } = await axios.get("https://api.razorpay.com/v1/payments", {
      auth: {
        username: process.env.RAZORPAY_KEY_ID,
        password: process.env.RAZORPAY_KEY_SECRET,
      },
    });
    return NextResponse.json({ payments: data.items });
  } catch (error) {
    console.error("Error fetching payments:", error.message);
    return NextResponse.json({ message: "Failed to fetch payments" }, { status: 500 });
  }
}
