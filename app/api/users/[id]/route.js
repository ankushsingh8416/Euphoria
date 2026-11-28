import dbConnect from "@/lib/dbConnect";
import User from "@/models/User";
import { getUser, isAdmin, unauthorized } from "@/lib/auth";
import { isValidObjectId } from "mongoose";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

const notFound = () => NextResponse.json({ error: "User not found" }, { status: 404 });
const isSelf = async (req, id) => (await getUser(req))?.id === id;

export async function GET(req, { params }) {
  const { id } = await params;
  if (!(await isAdmin(req)) && !(await isSelf(req, id))) return unauthorized();
  if (!isValidObjectId(id)) return notFound();
  try {
    await dbConnect();
    const user = await User.findById(id).select("-password").lean();
    return user ? NextResponse.json(user) : notFound();
  } catch (error) {
    console.error("Error in GET /api/users/[id]:", error);
    return NextResponse.json({ error: "Error retrieving user" }, { status: 500 });
  }
}

export async function PUT(req, { params }) {
  const { id } = await params;
  if (!(await isSelf(req, id))) return unauthorized();
  try {
    await dbConnect();
    const { fullName, email, password, profileImage } = await req.json();
    const updateData = { name: fullName, email, profileImage };

    if (password) {
      if (String(password).length < 8) {
        return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 });
      }
      updateData.password = await bcrypt.hash(password, 10);
    }

    const user = await User.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    }).select("-password");

    return user
      ? NextResponse.json({ message: "Profile updated successfully", user })
      : notFound();
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json({ error: "Email already in use" }, { status: 409 });
    }
    console.error("Error in PUT /api/users/[id]:", error);
    return NextResponse.json({ error: "Error updating profile" }, { status: 500 });
  }
}

export async function DELETE(req, { params }) {
  if (!(await isAdmin(req))) return unauthorized();
  const { id } = await params;
  if (!isValidObjectId(id)) return notFound();
  try {
    await dbConnect();
    const user = await User.findByIdAndDelete(id).select("-password");
    return user ? NextResponse.json({ message: "User deleted successfully", user }) : notFound();
  } catch (error) {
    console.error("Error in DELETE /api/users/[id]:", error);
    return NextResponse.json({ error: "Error deleting user" }, { status: 500 });
  }
}
