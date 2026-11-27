"use client";

import Link from "next/link";
import { useRef } from "react";
import { navLinks } from "./data";
import { useActive } from "./desktop-navigation";

export function MobileMenu() {
  const menu = useRef<HTMLDetailsElement>(null);
  const isActive = useActive();

  return <details className="mobile-nav" ref={menu} onKeyDown={event => {
    if (event.key === "Escape" && menu.current?.open) {
      menu.current.open = false;
      menu.current.querySelector("summary")?.focus();
    }
  }}>
    <summary>Menu</summary>
    <nav aria-label="Mobile navigation" onClick={event => {
      if ((event.target as HTMLElement).closest("a") && menu.current) menu.current.open = false;
    }}>
      {navLinks.map(([href, label]) => <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>{label}</Link>)}
      <Link className="btn btn-coral" href="/contact">Let’s work together</Link>
    </nav>
  </details>;
}
