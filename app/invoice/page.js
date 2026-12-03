 "use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FLAVORS, TOPPINGS, readOrder, calculateOrder, money } from "../../lib/order";

export default function Invoice() {
  const [order,setOrder]=useState({flavors:[],toppings:[]});
  const [ready,setReady]=useState(false);
  useEffect(()=>{setOrder(o=>({...o,...readOrder()}));setReady(true);},[]);
  if(!ready) return <section className="page-section container"><p>Loading invoice...</p></section>;
  const c=calculateOrder(order);
  const chosen=FLAVORS.filter(f=>(order.flavors||[]).includes(f.id));
  const toppings=TOPPINGS.filter(t=>(order.toppings||[]).includes(t.id));
  return <section className="page-section container">
    <div className="page-heading no-print"><p className="eyebrow">STEP 04 · ORDER REVIEW</p><h1>Your party, <em>on paper.</em></h1><p>Review your order details and print your estimated invoice.</p></div>
    <div className="invoice-wrap">
      <div className="invoice-paper">
        <div className="invoice-head"><div><span className="brand"><span className="brand-mark">✳</span> scoop<span className="brand-light">& celebrate</span></span><p className="small muted">Sweet celebrations start here.</p></div><div className="invoice-label"><strong>ORDER INVOICE</strong><span>SC-2026-001</span><span>{new Date().toLocaleDateString("en-IN")}</span></div></div>
        <div className="invoice-rule"></div>
        <div className="invoice-two-col"><div><p className="eyebrow">BILLED TO</p><strong>{order.name||"Customer name not added"}</strong><span>{order.phone||"Phone not added"}</span><span>{order.email||"Email not added"}</span></div><div><p className="eyebrow">EVENT DETAILS</p><strong>{order.eventType||"Party event"}</strong><span>{order.eventDate||"Date not selected"} · {order.eventTime||"Time not selected"}</span><span>{order.address||"Address not added"}{order.city?`, ${order.city}`:""}</span></div></div>
        <div className="invoice-rule"></div><p className="eyebrow">ORDER DETAILS</p>
        <div className="invoice-table"><div className="invoice-row invoice-table-head"><span>DESCRIPTION</span><span>DETAILS</span></div><div className="invoice-row"><span>Guests and servings</span><strong>{c.guests} guests · {c.totalScoops} scoops</strong></div><div className="invoice-row"><span>Flavors</span><strong>{chosen.length?chosen.map(f=>f.name).join(", "):"No flavors selected"}</strong></div><div className="invoice-row"><span>Toppings</span><strong>{toppings.length?toppings.map(t=>t.name).join(", "):"No toppings"}</strong></div><div className="invoice-row"><span>Average flavor + topping estimate</span><strong>{money(c.averageFlavorPrice+c.toppingCost)} / scoop</strong></div></div>
        <div className="invoice-totals"><div><span>Ice cream subtotal</span><strong>{money(c.subtotal)}</strong></div><div><span>Delivery charges</span><strong>{c.delivery===0?"FREE":money(c.delivery)}</strong></div><div className="grand-total"><span>ESTIMATED TOTAL</span><strong>{money(c.total)}</strong></div></div>
        {order.notes && <div className="invoice-notes"><strong>Special instructions:</strong> {order.notes}</div>}
        <div className="invoice-thanks"><strong>Thank you for choosing Scoop & Celebrate!</strong><span>Here's to good times and great scoops.</span></div>
        <p className="invoice-disclaimer">This is a project-generated estimate, not a tax invoice or confirmed commercial order. Final pricing and availability must be confirmed by the seller.</p>
      </div>
      <div className="invoice-actions no-print"><button className="button button-dark" onClick={()=>window.print()}>Print / Save as PDF ↗</button><Link href="/builder" className="button button-outline">Edit your order</Link></div>
    </div>
  </section>;
}