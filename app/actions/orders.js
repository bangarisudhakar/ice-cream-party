"use server";

import { revalidatePath } from "next/cache";
import connectDB from "../../lib/mongodb";
import Order from "../../lib/models/Order";
import { getSession } from "../../lib/auth";

const ALLOWED_STATUSES = ["pending", "confirmed", "preparing", "out-for-delivery", "delivered", "cancelled"];

export async function updateOrderStatus(formData) {
  const session = await getSession();
  if (!session || session.role !== "admin") throw new Error("Unauthorized");
  const id = String(formData.get("orderId") || "");
  const status = String(formData.get("status") || "");
  if (!ALLOWED_STATUSES.includes(status)) throw new Error("Invalid order status");
  await connectDB();
  await Order.findByIdAndUpdate(id, { status });
  revalidatePath("/admin");
  revalidatePath(`/orders/${id}`);
}
