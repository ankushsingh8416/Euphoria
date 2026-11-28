import Razorpay from "razorpay";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";
import Cart from "@/models/Cart";
import { getUser, unauthorized } from "@/lib/auth";
import { priceOrder } from "@/lib/payments";
import { isValidObjectId } from "mongoose";

// Creates a Razorpay order priced from the DB and a pending order record.
export async function POST(req) {
  const user = await getUser(req);
  if (!user?.id) return unauthorized();

  try {
    const { items, promoCode } = await req.json();
    const ids = (Array.isArray(items) ? items : []).map((i) => i?.productId).filter(isValidObjectId);

    await dbConnect();
    const products = await Product.find({ _id: { $in: ids } }, "title price").lean();
    const { lines, total, error } = priceOrder(products, items, promoCode);
    if (error) return NextResponse.json({ error }, { status: 400 });

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });
    const order = await razorpay.orders.create({
      amount: Math.round(total * 100), // paise
      currency: "INR",
      receipt: `rcpt_${Date.now()}`,
      payment_capture: 1,
    });

    await Cart.create({
      user: user.id,
      email: user.email,
      products: lines,
      totalAmount: total,
      razorpayOrderId: order.id,
    });

    return NextResponse.json({
      id: order.id,
      amount: order.amount,
      currency: order.currency,
      key: process.env.RAZORPAY_KEY_ID,
    });
  } catch (error) {
    console.error("Razorpay order error:", error);
    return NextResponse.json({ error: "Could not start payment" }, { status: 500 });
  }
}
