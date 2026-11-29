 "use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { FLAVORS, TOPPINGS, readOrder, saveOrder } from "../../lib/order";
import OrderSummary from "../../components/OrderSummary";

export default function Builder() {
  const [order, setOrder] = useState({ flavors: [], toppings: [], guests: 50, scoopsPerGuest: 2 });
  useEffect(() => { const saved = readOrder(); setOrder(o => ({...o, ...saved})); }, []);
  const update = (key, value) => { const next = {...order, [key]:value}; setOrder(next); saveOrder(next); };
  const toggle = (key, id) => update(key, (order[key] || []).includes(id) ? order[key].filter(x => x !== id) : [...(order[key] || []), id]);
  return <section className="page-section container">
    <div className="page-heading"><p className="eyebrow">STEP 01 · CUSTOMISE</p><h1>Build your <em>dream menu.</em></h1><p>Pick the scoops and toppings your guests will love.</p></div>
    <div className="builder-layout"><div className="builder-main">
      <div className="panel"><div className="panel-heading"><div><p className="eyebrow">THE SCOOP LINEUP</p><h2>Choose your flavors</h2></div><span className="selection-count">{order.flavors.length} selected</span></div>
        <div className="choice-grid">{FLAVORS.map(f => <button type="button" key={f.id} onClick={() => toggle("flavors", f.id)} className={`choice-card ${order.flavors.includes(f.id) ? "chosen" : ""}`}><span className="choice-emoji" style={{background:f.color}}>{f.emoji}</span><span className="choice-copy"><strong>{f.name}</strong><small>₹{f.price} / scoop</small></span><span className="check">{order.flavors.includes(f.id) ? "✓" : "+"}</span></button>)}</div>
        <p className="helper">Choose at least one flavor to make your order.</p>
      </div>
      <div className="panel"><div className="panel-heading"><div><p className="eyebrow">THE FINISHING TOUCH</p><h2>Add toppings</h2></div><span className="selection-count">Optional</span></div>
        <div className="topping-list">{TOPPINGS.map(t => <label className="topping-row" key={t.id}><input type="checkbox" checked={order.toppings.includes(t.id)} onChange={() => toggle("toppings", t.id)}/><span>{t.name}</span><strong>+₹{t.price}</strong></label>)}</div>
      </div>
      <div className="panel"><p className="eyebrow">YOUR CROWD</p><h2>How many guests?</h2><div className="field-grid"><label className="field"><span>Number of guests</span><input type="number" min="1" value={order.guests} onChange={e => update("guests", Math.max(1, Number(e.target.value)))}/></label><label className="field"><span>Scoops per guest</span><select value={order.scoopsPerGuest} onChange={e => update("scoopsPerGuest", Number(e.target.value))}><option value="1">1 scoop</option><option value="2">2 scoops</option><option value="3">3 scoops</option><option value="4">4 scoops</option></select></label></div>
      </div>
      <div className="form-actions"><Link className="button button-dark" href="/calculator">Continue to calculator →</Link></div>
    </div><OrderSummary order={order}/></div>
  </section>;
}