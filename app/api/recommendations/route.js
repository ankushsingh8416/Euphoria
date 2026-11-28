import { NextResponse } from "next/server";
import { isValidObjectId } from "mongoose";
import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";
import Cart from "@/models/Cart";
import { recommend } from "@/lib/recommend";

const ids = (v) => (v || "").split(",").filter(isValidObjectId).slice(0, 20);

// GET /api/recommendations?seed=<ids, most relevant first>&exclude=<ids>&limit=8
export async function GET(req) {
  const { searchParams } = new URL(req.url);
  const limit = Math.min(Math.max(parseInt(searchParams.get("limit")) || 8, 1), 24);

  try {
    await dbConnect();
    const [products, orders] = await Promise.all([
      Product.find({}, "title price page category brand color images newArrivals readyToShip createdAt").lean(),
      // ponytail: last 5000 paid orders; switch to a $group aggregation if order volume outgrows this
      Cart.find({ paymentStatus: { $ne: "pending" } }, "products.productId")
        .sort({ createdAt: -1 })
        .limit(5000)
        .lean(),
    ]);

    const result = recommend({
      products,
      seedIds: ids(searchParams.get("seed")),
      excludeIds: ids(searchParams.get("exclude")),
      orders: orders.map((o) => o.products.map((p) => p.productId)),
      limit,
    });

    // Output depends only on the URL, so the CDN can cache it per query string.
    return NextResponse.json(result, {
      headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
    });
  } catch (error) {
    console.error("Error in GET /api/recommendations:", error);
    return NextResponse.json({ error: "Error loading recommendations" }, { status: 500 });
  }
}
