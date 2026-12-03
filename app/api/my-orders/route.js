import { NextResponse } from "next/server";
import connectDB from "../../../lib/mongodb";
import Order from "../../../lib/models/Order";
import { getSession } from "../../../lib/auth";
export const runtime = "nodejs";
export async function GET() {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ message: "Please log in." }, { status: 401 });
    await connectDB();
    const orders = await Order.find({ user: session.id }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ orders });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Unable to load your orders." }, { status: 500 });
  }
}
