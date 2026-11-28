import dbConnect from "@/lib/dbConnect";
import Product from "@/models/Product";
import { isAdmin, unauthorized } from "@/lib/auth";
import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";

const notFound = () => NextResponse.json({ error: "Product not found" }, { status: 404 });

export async function GET(req, { params }) {
  const { id } = await params;
  if (!isValidObjectId(id)) return notFound();
  try {
    await dbConnect();
    const product = await Product.findById(id).lean();
    return product ? NextResponse.json(product) : notFound();
  } catch (error) {
    console.error("Error in GET /api/products/[id]:", error);
    return NextResponse.json({ error: "Error retrieving product" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  if (!(await isAdmin(req))) return unauthorized();
  const { id } = await params;
  if (!isValidObjectId(id)) return notFound();
  try {
    await dbConnect();
    const product = await Product.findByIdAndDelete(id);
    return product
      ? NextResponse.json({ message: "Product deleted successfully", product })
      : notFound();
  } catch (error) {
    console.error("Error in DELETE /api/products/[id]:", error);
    return NextResponse.json({ error: "Error deleting product" }, { status: 500 });
  }
}
