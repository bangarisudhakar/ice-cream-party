import Link from "next/link";
import { ArrowRight, IceCreamBowl, CalendarDays, Calculator, ReceiptText } from "lucide-react";

const features = [
  { icon: IceCreamBowl, title: "Create your flavor lineup", text: "Mix crowd favourites with exciting flavours and toppings.", href: "/builder", link: "Build your menu" },
  { icon: Calculator, title: "Know how much to order", text: "Estimate scoops and costs based on your guest count.", href: "/calculator", link: "Calculate quantity" },
  { icon: CalendarDays, title: "Book your delivery", text: "Tell us where and when the celebration is happening.", href: "/delivery", link: "Plan delivery" },
  { icon: ReceiptText, title: "Get your order invoice", text: "Review your selections and print a clear order summary.", href: "/invoice", link: "View invoice" }
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill"><span className="dot"></span> BIG DAYS DESERVE BIG SCOOPS</span>
            <h1>Make your party<br/><em>a little sweeter.</em></h1>
            <p className="hero-text">Your favourite ice cream, in party-sized portions. Build a delicious menu, calculate what you need and get it delivered for your big day.</p>
            <div className="hero-actions">
              <Link className="button button-dark" href="/builder">Build your party <ArrowRight size={17}/></Link>
              <Link className="text-link" href="/flavors">Explore flavors <span>↗</span></Link>
            </div>
            <div className="hero-note"><span className="avatar-stack">🍓 🍫 🥭</span><span>Made for birthdays, weddings<br/>and every reason to celebrate.</span></div>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div>
            <div className="hero-scoop scoop-pink">🍓</div><div className="hero-scoop scoop-yellow">🍦</div><div className="hero-scoop scoop-brown">🍫</div>
            <div className="art-caption"><span>THE PARTY STARTER</span><strong>Happiness<br/>by the scoop.</strong></div>
            <span className="sparkle sparkle-one">✳</span><span className="sparkle sparkle-two">✦</span><span className="sparkle sparkle-three">✧</span>
          </div>
        </div>
      </section>
      <section className="section container">
        <div className="section-heading"><div><p className="eyebrow">HOW IT WORKS</p><h2>From first scoop<br/>to final <em>celebration.</em></h2></div><p className="section-intro">Everything you need to organise a sweet, stress-free ice cream party is right here.</p></div>
        <div className="feature-grid">
          {features.map(({icon: Icon, title, text, href, link}, i) => <article className="feature-card" key={title}><div className="feature-top"><span className="feature-icon"><Icon size={22}/></span><span className="feature-number">0{i+1}</span></div><h3>{title}</h3><p>{text}</p><Link href={href}>{link} <ArrowRight size={15}/></Link></article>)}
        </div>
      </section>
      <section className="cta-band"><div className="container cta-inner"><div><p className="eyebrow">LET'S MAKE IT A PARTY</p><h2>Good times. Great flavours.<br/><em>One happy order.</em></h2></div><Link className="button button-light" href="/builder">Start planning <ArrowRight size={17}/></Link></div></section>
    </>
  );
}