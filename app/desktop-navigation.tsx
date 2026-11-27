"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "./data";

export function useActive() {
  const pathname = usePathname();
  return (href: string) => !href.includes("#") && (href === "/" ? pathname === "/" : pathname.startsWith(href));
}

export function DesktopNavigation() {
  const isActive = useActive();
  return <nav className="desktop-nav" aria-label="Main navigation">{navLinks.map(([href, label]) =>
    <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined}>{label}</Link>)}</nav>;
}
