import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "../../../../lib/mongodb";
import User from "../../../../lib/models/User";
import { createSession } from "../../../../lib/auth";

export const runtime = "nodejs";
export async function POST(request) {
  try {
    const { name, email, password } = await request.json();
    if (!name?.trim() || !/^\S+@\S+\.\S+$/.test(email || "") || typeof password !== "string" || password.length < 8) {
      return NextResponse.json({ message: "Enter a valid name and email. Password must contain at least 8 characters." }, { status: 400 });
    }
    await connectDB();
    const normalizedEmail = email.trim().toLowerCase();
    if (await User.exists({ email: normalizedEmail })) return NextResponse.json({ message: "This email is already registered." }, { status: 409 });
    const passwordHash = await bcrypt.hash(password, 12);
    const role = process.env.ADMIN_EMAIL?.toLowerCase() === normalizedEmail ? "admin" : "customer";
    const user = await User.create({ name: name.trim(), email: normalizedEmail, passwordHash, role });
    await createSession(user);
    return NextResponse.json({ message: "Account created successfully.", user: { id: String(user._id), name: user.name, email: user.email, role: user.role } }, { status: 201 });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json({ message: error.message?.includes("MONGODB_URI") || error.message?.includes("AUTH_SECRET") ? error.message : "Unable to create account. Please try again." }, { status: 500 });
  }
}
