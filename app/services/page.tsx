import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components";
import { services } from "../data";

export const metadata: Metadata = { title: "Services", description: "Custom software development, React and Next.js websites, backend and API engineering with ASP.NET Core, and full-stack product development.", alternates: { canonical: "/services" } };

export default function Services() {
  return <main id="top"><PageHero eyebrow="Services" title="From business challenges to digital solutions." description="From a new application to a focused technical improvement, each engagement begins with understanding the context and agreeing on a useful scope." />
    <div className="wrap page-content">{services.map((s, i) => <section className="block" id={s.id} key={s.id}>
      <div><span className="label">0{i + 1} / Service</span><h2 style={{ marginTop: 12 }}>{s.title}</h2></div>
      <div>
        <h3>{s.problem}</h3><p>{s.summary}</p>
        <p><strong>Who it helps:</strong> {s.who}</p>
        <p><strong>What you receive:</strong></p><ul>{s.receive.map(r => <li key={r}>{r}</li>)}</ul>
        <p><strong>Capabilities:</strong></p><ul className="pills">{s.capabilities.split(" · ").map(c => <li key={c}>{c}</li>)}</ul>
        <Link className="link-arrow" href={`/contact?service=${s.id}`}>Discuss this service <ArrowUpRight aria-hidden="true" /><span className="sr-only">: {s.title}</span></Link>
      </div>
    </section>)}</div>
  </main>;
}
