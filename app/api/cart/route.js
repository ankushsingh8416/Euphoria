import Cart from "@/models/Cart";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import { getUser, isAdmin, unauthorized } from "@/lib/auth";
import { isValidSignature } from "@/lib/payments";

// Confirms a payment: only a valid Razorpay signature marks the order paid.
export async function POST(req) {
  const user = await getUser(req);
  if (!user?.id) return unauthorized();

  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = await req.json();
    if (
      !isValidSignature(
        razorpay_order_id,
        razorpay_payment_id,
        razorpay_signature,
        process.env.RAZORPAY_KEY_SECRET
      )
    ) {
      return NextResponse.json({ error: "Payment verification failed" }, { status: 400 });
    }

    await dbConnect();
    const cart = await Cart.findOneAndUpdate(
      { razorpayOrderId: String(razorpay_order_id), user: user.id },
      { paymentStatus: "completed", razorpayPaymentId: String(razorpay_payment_id) },
      { new: true }
    );
    if (!cart) return NextResponse.json({ error: "Order not found" }, { status: 404 });

    return NextResponse.json({ message: "Payment verified", cart }, { status: 201 });
  } catch (error) {
    console.error("Error confirming order:", error);
    return NextResponse.json({ error: "Failed to confirm order" }, { status: 500 });
  }
}

export async function GET(req) {
  if (!(await isAdmin(req))) return unauthorized();
  try {
    await dbConnect();
    // Legacy orders have no "pending" state; abandoned checkouts stay hidden.
    const carts = await Cart.find({ paymentStatus: { $ne: "pending" } }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(carts);
  } catch (error) {
    console.error("Error in GET /api/cart:", error);
    return NextResponse.json({ error: "Error retrieving orders" }, { status: 500 });
  }
}
