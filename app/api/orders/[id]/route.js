import { NextResponse } from "next/server";
import mongoose from "mongoose";
import connectDB from "../../../../lib/mongodb";
import Order from "../../../../lib/models/Order";
import { getSession } from "../../../../lib/auth";
export const runtime = "nodejs";
export async function GET(_request, { params }) {
  try {
    const { id } = await params;
    await connectDB();
    const filter = mongoose.isValidObjectId(id) ? { _id: id } : { orderNumber: id };
    const order = await Order.findOne(filter).lean();
    if (!order) return NextResponse.json({ message: "Order not found." }, { status: 404 });
    const session = await getSession();
    if (order.user && (!session || (String(order.user) !== session.id && session.role !== "admin"))) return NextResponse.json({ message: "You are not allowed to view this order." }, { status: 403 });
    return NextResponse.json({ order });
  } catch (error) {
    console.error("Order lookup error:", error);
    return NextResponse.json({ message: "Unable to load order." }, { status: 500 });
  }
}
