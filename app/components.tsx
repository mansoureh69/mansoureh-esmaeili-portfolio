import Link from "next/link";
import type { ReactNode } from "react";
import { contact } from "./data";
import { MobileMenu } from "./mobile-menu";
import { DesktopNavigation } from "./desktop-navigation";

export function Header() {
  return <header className="header">
    <a href="#main-content" className="skip-link">Skip to content</a>
    <div className="wrap nav">
      <Link href="/" className="brand" aria-label="Mansoureh Esmaeili, home">
        <span className="brand-mark" aria-hidden="true">M</span>
        <span><strong>Mansoureh Esmaeili</strong><small>Senior Software Engineer</small></span>
      </Link>
      <DesktopNavigation />
      <Link className="btn btn-coral nav-cta" href="/contact">Let’s work together</Link>
      <MobileMenu />
    </div>
  </header>;
}

export function Footer() {
  return <footer className="footer">
    <div className="wrap">
      <div className="footer-grid">
        <div>
          <p className="footer-sign">Mansoureh Esmaeili</p>
          <p>Senior Software Engineer · Backend-focused full-stack. Open to international remote roles and freelance projects.</p>
        </div>
        <nav aria-label="Footer">
          <Link href="/projects">Projects</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <nav aria-label="Elsewhere">
          <a href={`mailto:${contact.email}`}>Email</a>
          <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={contact.github} target="_blank" rel="noreferrer">GitHub</a>
        </nav>
      </div>
      <div className="footer-bottom"><span>© 2026 Mansoureh Esmaeili</span><a href="#top">Back to top ↑</a></div>
    </div>
  </footer>;
}

export function PageHero({ eyebrow, title, description, children }: { eyebrow: string; title: string; description: string; children?: ReactNode }) {
  return <section className="page-hero wrap">{children}<p className="eyebrow">{eyebrow}</p><h1 className="display">{title}</h1><p>{description}</p></section>;
}
