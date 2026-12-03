import connectDB from "../../lib/mongodb";
import Order from "../../lib/models/Order";
import { updateOrderStatus } from "../actions/orders";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  await connectDB();
  const orders = await Order.find().sort({ createdAt: -1 }).limit(100).lean();
  const revenue = orders.filter((order) => order.status !== "cancelled").reduce((sum, order) => sum + (order.pricing?.total || 0), 0);
  const pending = orders.filter((order) => order.status === "pending").length;
  const money = (value) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value || 0);

  return (
    <section className="page-section container">
      <div className="page-heading"><p className="eyebrow">ADMINISTRATION</p><h1>Order <em>dashboard</em></h1><p>Monitor orders and update their fulfillment status.</p></div>
      <div className="field-grid">
        <div className="panel"><p className="eyebrow">TOTAL ORDERS</p><h2>{orders.length}</h2></div>
        <div className="panel"><p className="eyebrow">PENDING ORDERS</p><h2>{pending}</h2></div>
        <div className="panel"><p className="eyebrow">ORDER VALUE</p><h2>{money(revenue)}</h2></div>
      </div>
      <div className="panel" style={{ marginTop: 24, overflowX: "auto" }}>
        <h2>Recent orders</h2>
        {orders.length === 0 ? <p>No orders have been placed yet.</p> : <table style={{ width: "100%", borderCollapse: "collapse", minWidth: 720 }}>
          <thead><tr><th align="left">Order</th><th align="left">Customer</th><th align="left">Event date</th><th align="left">Total</th><th align="left">Status</th><th align="left">Update</th></tr></thead>
          <tbody>{orders.map((order) => <tr key={String(order._id)} style={{ borderTop: "1px solid #eee" }}>
            <td style={{ padding: "12px 8px" }}>{order.orderNumber}</td><td>{order.customer?.name}<br/><small>{order.customer?.phone}</small></td><td>{order.event?.date}</td><td>{money(order.pricing?.total)}</td><td>{order.status}</td>
            <td><form action={updateOrderStatus} style={{ display: "flex", gap: 6 }}><input type="hidden" name="orderId" value={String(order._id)} /><select name="status" defaultValue={order.status}>{["pending", "confirmed", "preparing", "out-for-delivery", "delivered", "cancelled"].map((status) => <option key={status} value={status}>{status}</option>)}</select><button className="button button-dark" type="submit">Save</button></form></td>
          </tr>)}</tbody>
        </table>}
      </div>
    </section>
  );
}
