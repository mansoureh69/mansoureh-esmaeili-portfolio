import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components";
import { ExperienceTimeline } from "../experience-timeline";

export const metadata: Metadata = { title: "About", description: "Mansoureh Esmaeili: Senior Software Engineer and backend-focused full-stack developer. Engineering philosophy and professional experience across enterprise software, .NET, and modern frontends.", alternates: { canonical: "/about" } };

export default function About() {
  return <main id="top"><PageHero eyebrow="About" title="Curious by nature. Engineer by practice." description="I’m Mansoureh Esmaeili, a Senior Software Engineer with 8+ years of experience connecting reliable backend systems with thoughtful interfaces." />
    <div className="wrap page-content">
      <section className="block"><span className="label">Engineering philosophy</span><div><h2>Start with the problem.</h2><p>I work across backend and frontend systems, connecting user experience with reliable application architecture. My focus is on understanding business requirements, designing maintainable solutions, and building software that can evolve with changing needs.</p><p>My work spans booking, payments, retail, POS, inventory, accounting, and HR. I care about clear boundaries, tests that protect important behaviour, and code a team can continue to change.</p></div></section>
      <section className="block"><span className="label">Working together</span><div><h2>Ownership with communication.</h2><p>I collaborate with distributed teams, contribute to code reviews and architecture discussions, and share technical knowledge through mentoring and practical documentation.</p><p>I use AI tools for coding assistance, debugging, analysis, and documentation, with engineering review and validation. Distributed systems, MCP, and RAG are continuing areas of exploration.</p></div></section>
      <section className="block" id="experience"><span className="label">Experience</span><div><h2>Experience built through real-world challenges.</h2></div></section>
      <ExperienceTimeline />
      <section className="block" style={{ marginTop: 64 }}><span className="label">What’s next</span><div><h2>A problem worth solving.</h2><p>I’m open to international remote roles, freelance projects, and technical collaboration. Tell me about your team, product, or engineering challenge.</p><Link className="btn btn-coral" href="/contact">Let’s work together <ArrowUpRight aria-hidden="true" /></Link></div></section>
    </div>
  </main>;
}
