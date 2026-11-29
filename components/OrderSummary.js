import { calculateOrder, money } from "../lib/order";

export default function OrderSummary({ order }) {
  const c = calculateOrder(order);
  return (
    <aside className="summary-card">
      <p className="eyebrow">YOUR ORDER AT A GLANCE</p>
      <h3>Party summary</h3>
      <div className="summary-line"><span>Guests</span><strong>{c.guests}</strong></div>
      <div className="summary-line"><span>Total scoops</span><strong>{c.totalScoops}</strong></div>
      <div className="summary-line"><span>Flavor choices</span><strong>{(order.flavors || []).length}</strong></div>
      <div className="summary-line"><span>Subtotal</span><strong>{money(c.subtotal)}</strong></div>
      <div className="summary-line"><span>Delivery</span><strong>{c.delivery === 0 ? "Free" : money(c.delivery)}</strong></div>
      <div className="summary-total"><span>Estimated total</span><strong>{money(c.total)}</strong></div>
      <p className="small muted">Final pricing may vary based on availability and delivery location.</p>
    </aside>
  );
}