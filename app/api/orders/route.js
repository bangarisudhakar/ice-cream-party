import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import connectDB from "../../../lib/mongodb";
import Order from "../../../lib/models/Order";
import { getSession } from "../../../lib/auth";
import { calculateOrder } from "../../../lib/order";

export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await getSession();
    if (!session || session.role !== "admin") return NextResponse.json({ message: "Admin access required." }, { status: 403 });
    await connectDB();
    const orders = await Order.find().sort({ createdAt: -1 }).limit(100).lean();
    return NextResponse.json({ orders });
  } catch (error) {
    console.error("Orders fetch error:", error);
    return NextResponse.json({ message: "Unable to load orders." }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const data = await request.json();
    const required = ["name", "phone", "address", "city", "eventDate"];
    if (!data || required.some((key) => !String(data[key] || "").trim())) {
      return NextResponse.json({ message: "Please complete all required delivery details." }, { status: 400 });
    }
    if (!/^\d{10}$/.test(String(data.phone))) return NextResponse.json({ message: "Enter a valid 10-digit phone number." }, { status: 400 });

    const session = await getSession();
    const pricing = calculateOrder(data);
    await connectDB();
    const orderNumber = `SCP-${randomUUID().slice(0, 8).toUpperCase()}`;
    const order = await Order.create({
      orderNumber,
      user: session?.id || null,
      customer: { name: data.name.trim(), email: String(data.email || "").trim().toLowerCase(), phone: String(data.phone), address: data.address.trim(), city: data.city.trim() },
      event: { type: data.eventType || "Birthday", date: data.eventDate, time: data.eventTime || "", notes: data.notes || "" },
      selections: { flavors: Array.isArray(data.flavors) ? data.flavors : [], toppings: Array.isArray(data.toppings) ? data.toppings : [], guests: pricing.guests, scoopsPerGuest: pricing.scoops },
      pricing: { subtotal: pricing.subtotal, delivery: pricing.delivery, total: pricing.total },
      deliveryRequired: data.deliveryRequired !== false,
    });
    return NextResponse.json({ message: "Order saved successfully!", orderId: String(order._id), orderNumber: order.orderNumber, order }, { status: 201 });
  } catch (error) {
    console.error("Order creation error:", error);
    return NextResponse.json({ message: error.message?.includes("MONGODB_URI") ? error.message : "Unable to save your order. Please try again." }, { status: 500 });
  }
}
