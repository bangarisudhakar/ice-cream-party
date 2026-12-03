import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectDB from "../../../../lib/mongodb";
import User from "../../../../lib/models/User";
import { createSession } from "../../../../lib/auth";

export const runtime = "nodejs";
export async function POST(request) {
  try {
    const { email, password } = await request.json();
    if (!email || !password) return NextResponse.json({ message: "Email and password are required." }, { status: 400 });
    await connectDB();
    const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+passwordHash");
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) return NextResponse.json({ message: "Invalid email or password." }, { status: 401 });
    await createSession(user);
    return NextResponse.json({ message: "Login successful.", user: { id: String(user._id), name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ message: error.message?.includes("MONGODB_URI") || error.message?.includes("AUTH_SECRET") ? error.message : "Unable to log in. Please try again." }, { status: 500 });
  }
}
