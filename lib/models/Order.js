import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  orderNumber: { type: String, required: true, unique: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },
  customer: {
    name: { type: String, required: true }, email: String, phone: { type: String, required: true },
    address: { type: String, required: true }, city: { type: String, required: true },
  },
  event: { type: { type: String, default: "Birthday" }, date: { type: String, required: true }, time: String, notes: String },
  selections: { flavors: [String], toppings: [String], guests: Number, scoopsPerGuest: Number },
  pricing: { subtotal: Number, delivery: Number, total: Number },
  deliveryRequired: { type: Boolean, default: true },
  status: { type: String, enum: ["pending", "confirmed", "preparing", "out-for-delivery", "delivered", "cancelled"], default: "pending" },
  paymentStatus: { type: String, enum: ["unpaid", "paid", "refunded"], default: "unpaid" },
}, { timestamps: true });

export default mongoose.models.Order || mongoose.model("Order", OrderSchema);
