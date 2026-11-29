
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/", "Home"],
  ["/flavors", "Flavors"],
  ["/builder", "Build your party"],
  ["/calculator", "Calculator"],
  ["/delivery", "Delivery"],
  ["/invoice", "Invoice"],
  ["/login", "Login"],
  ["/register", "Register"]
];

export default function Navbar() {
  const path = usePathname();

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand">
          <span className="brand-mark">✳</span> scoop
          <span className="brand-light">& celebrate</span>
        </Link>

        <nav className="nav-links">
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              className={path === href ? "active" : ""}
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/builder" className="nav-cta">
          Start an order <span>↗</span>
        </Link>
      </div>
    </header>
  );
}
