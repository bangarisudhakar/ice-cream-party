 "use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { readOrder, saveOrder, calculateOrder, money } from "../../lib/order";

export default function Calculator() {
  const [order, setOrder] = useState({guests:50, scoopsPerGuest:2, flavors:[], toppings:[]});
  useEffect(() => setOrder(o => ({...o, ...readOrder()})), []);
  const update = (key, value) => { const next={...order,[key]:value}; setOrder(next); saveOrder(next); };
  const c = calculateOrder(order);
  return <section className="page-section container">
    <div className="page-heading"><p className="eyebrow">STEP 02 · PLAN YOUR QUANTITY</p><h1>Big party? We've got the <em>math.</em></h1><p>Adjust your guest count and servings to get an instant estimate.</p></div>
    <div className="calculator-layout"><div className="panel calculator-panel">
      <p className="eyebrow">SERVING ESTIMATOR</p><h2>Tell us about your party</h2>
      <label className="field"><span>Number of guests</span><input type="number" min="1" value={order.guests} onChange={e=>update("guests",Math.max(1,Number(e.target.value)))}/></label>
      <label className="field"><span>Scoops per guest</span><select value={order.scoopsPerGuest} onChange={e=>update("scoopsPerGuest",Number(e.target.value))}><option value="1">1 scoop</option><option value="2">2 scoops</option><option value="3">3 scoops</option><option value="4">4 scoops</option></select></label>
      <div className="tip-box">✦ <span>Party tip: Plan for 2 scoops per guest for a generous serving.</span></div>
      <Link className="button button-dark full-button" href="/delivery">Continue to delivery →</Link>
    </div><div className="estimate-card"><p className="eyebrow">YOUR ESTIMATED ORDER</p><div className="estimate-number">{c.totalScoops}<span> scoops</span></div><p className="muted">Recommended total for {c.guests} guests</p><div className="estimate-divider"></div><div className="summary-line"><span>Average flavor price</span><strong>{money(c.averageFlavorPrice)}</strong></div><div className="summary-line"><span>Toppings per scoop</span><strong>{money(c.toppingCost)}</strong></div><div className="summary-line"><span>Ice cream subtotal</span><strong>{money(c.subtotal)}</strong></div><div className="summary-line"><span>Delivery estimate</span><strong>{c.delivery ? money(c.delivery) : "Free"}</strong></div><div className="summary-total"><span>Estimated total</span><strong>{money(c.total)}</strong></div><p className="small muted">Delivery is free on orders of ₹5,000 or more. Prices are estimates.</p></div></div>
  </section>;
}