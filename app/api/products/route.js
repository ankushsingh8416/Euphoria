import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";
import { isAdmin, unauthorized } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function POST(req) {
  if (!(await isAdmin(req))) return unauthorized();
  try {
    await dbConnect();
    const product = await Product.create(await req.json());
    return NextResponse.json({ message: "Product created successfully!", product }, { status: 201 });
  } catch (error) {
    const status = error.name === "ValidationError" ? 400 : 500;
    return NextResponse.json({ error: "Error saving product", details: error.message }, { status });
  }
}

export async function GET() {
  try {
    await dbConnect();
    const products = await Product.find().lean();
    return NextResponse.json(products, {
      headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" },
    });
  } catch (error) {
    console.error("Error in GET /api/products:", error);
    return NextResponse.json({ error: "Error retrieving products" }, { status: 500 });
  }
}
