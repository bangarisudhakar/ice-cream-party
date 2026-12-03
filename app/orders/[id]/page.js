import connectDB from "../../../lib/mongodb";
import Order from "../../../lib/models/Order";
import { getSession } from "../../../lib/auth";
import mongoose from "mongoose";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";
export default async function OrderDetails({ params }) {
  const { id } = await params;
  await connectDB();
  const filter = mongoose.isValidObjectId(id) ? { _id: id } : { orderNumber: id };
  const order = await Order.findOne(filter).lean();
  if (!order) notFound();
  const session = await getSession();
  if (order.user && (!session || (String(order.user) !== session.id && session.role !== "admin"))) redirect("/login");
  const money = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });
  return <main className="page-section container"><div className="page-heading"><p className="eyebrow">ORDER CONFIRMATION</p><h1>Your order <em>details</em></h1><p>Thank you for choosing Scoop & Celebrate.</p></div><div className="panel"><h2>{order.orderNumber}</h2><p><strong>Order status:</strong> {order.status}</p><p><strong>Customer:</strong> {order.customer.name}</p><p><strong>Event:</strong> {order.event.type} · {order.event.date} · {order.event.time}</p><p><strong>Delivery address:</strong> {order.customer.address}, {order.customer.city}</p><p><strong>Guests:</strong> {order.selections.guests} · <strong>Scoops per guest:</strong> {order.selections.scoopsPerGuest}</p><p><strong>Flavors:</strong> {(order.selections.flavors || []).join(", ") || "Not specified"}</p><p><strong>Toppings:</strong> {(order.selections.toppings || []).join(", ") || "None"}</p><hr/><p>Subtotal: {money.format(order.pricing.subtotal)}</p><p>Delivery: {money.format(order.pricing.delivery)}</p><h2>Total: {money.format(order.pricing.total)}</h2><Link className="button button-dark" href="/">Back to Home</Link></div></main>;
}
