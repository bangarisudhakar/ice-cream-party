import Link from "next/link";
import { FLAVORS, money } from "../../lib/order";

export default function Flavors() {
  return <section className="page-section container">
    <div className="page-heading"><p className="eyebrow">THE FLAVOUR COLLECTION</p><h1>Find your <em>happy scoop.</em></h1><p>Six delicious crowd-pleasers to make your celebration memorable.</p></div>
    <div className="flavor-grid">
      {FLAVORS.map((f, i) => <article className="flavor-card" key={f.id}>
        <div className="flavor-visual" style={{background:f.color}}><span>{f.emoji}</span><small>0{i+1}</small></div>
        <div className="flavor-info"><div><h3>{f.name}</h3><p>{f.description}</p></div><strong>{money(f.price)}<small> / scoop</small></strong></div>
      </article>)}
    </div>
    <div className="center-action"><Link href="/builder" className="button button-dark">Choose your flavors →</Link></div>
  </section>;
}