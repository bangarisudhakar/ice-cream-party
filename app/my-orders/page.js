"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("/api/my-orders").then(async (response) => {
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || "Unable to load orders");
      setOrders(data.orders || []);
    }).catch((err) => setError(err.message)).finally(() => setLoading(false));
  }, []);
  return <section className="page-section container"><div className="page-heading"><p className="eyebrow">YOUR ACCOUNT</p><h1>My <em>orders</em></h1><p>Review your saved party orders and their status.</p></div><div className="panel">{loading ? <p>Loading your orders…</p> : error ? <p>{error}</p> : orders.length === 0 ? <p>You haven't placed an order while logged in yet. <Link href="/builder">Start planning your party</Link>.</p> : orders.map((order) => <article key={order._id} style={{ padding: "16px 0", borderBottom: "1px solid #eee" }}><h3>{order.orderNumber}</h3><p>{order.event?.type} · {order.event?.date} · ₹{order.pricing?.total}</p><p>Status: <strong>{order.status}</strong></p><Link href={`/orders/${order._id}`}>View order details →</Link></article>)}</div></section>;
}
