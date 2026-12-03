"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  ["/", "Home"], ["/flavors", "Flavors"], ["/builder", "Build your party"],
  ["/calculator", "Calculator"], ["/delivery", "Delivery"], ["/invoice", "Invoice"],
];

export default function Navbar() {
  const path = usePathname();
  const [user, setUser] = useState(null);
  useEffect(() => {
    fetch("/api/auth/me").then((response) => response.json()).then((data) => setUser(data.user)).catch(() => setUser(null));
  }, [path]);

  const logout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    window.location.href = "/";
  };

  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link href="/" className="brand"><span className="brand-mark">✳</span> scoop<span className="brand-light">& celebrate</span></Link>
        <nav className="nav-links">
          {links.map(([href, label]) => <Link key={href} href={href} className={path === href ? "active" : ""}>{label}</Link>)}
          {user && <Link href="/my-orders" className={path === "/my-orders" ? "active" : ""}>My orders</Link>}
          {user?.role === "admin" && <Link href="/admin" className={path.startsWith("/admin") ? "active" : ""}>Admin</Link>}
          {user ? <button type="button" onClick={logout} style={{ border: 0, background: "transparent", cursor: "pointer", color: "inherit", font: "inherit" }}>Logout</button> : <><Link href="/login" className={path === "/login" ? "active" : ""}>Login</Link><Link href="/register" className={path === "/register" ? "active" : ""}>Register</Link></>}
        </nav>
        <Link href="/builder" className="nav-cta">Start an order <span>↗</span></Link>
      </div>
    </header>
  );
}
