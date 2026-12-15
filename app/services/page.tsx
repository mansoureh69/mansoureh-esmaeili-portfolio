import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components";
import { pathways, services } from "../data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Backend & API Engineering with ASP.NET Core, Custom Software & Digital Product Development, Full-Stack Web Development with React/Next.js, and AI & Business Workflow Automation.",
  alternates: { canonical: "/services" },
};

export default function Services() {
  return (
    <main id="top">
      <PageHero
        eyebrow="Services"
        title="Direct senior engineering for teams and businesses."
        description="Whether you are strengthening a software team or building a digital product and automated workflows, you work directly with me—from problem definition through implementation."
      />
      <div className="wrap page-content">
        <div className="pathways-grid" style={{ marginBottom: 48 }}>
          {pathways.map(pathway => (
            <article className="pathway-card" key={pathway.id}>
              <p className="eyebrow">{pathway.eyebrow}</p>
              <h2>{pathway.title}</h2>
              <p>{pathway.summary}</p>
              <ul>
                {pathway.focus.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <Link className="link-arrow" href={pathway.ctaHref}>
                {pathway.ctaLabel} <ArrowUpRight aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        {services.map((s, i) => (
          <section className="block" id={s.id} key={s.id}>
            <div>
              <span className="label">
                0{i + 1} / {s.audience}
              </span>
              <h2 style={{ marginTop: 12 }}>{s.title}</h2>
            </div>
            <div>
              <h3>{s.problem}</h3>
              <p>{s.summary}</p>
              <p>
                <strong>Who it helps:</strong> {s.who}
              </p>
              <p>
                <strong>Scope of work:</strong>
              </p>
              <ul>
                {s.receive.map(r => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p>
                <strong>Relevant technologies &amp; capabilities:</strong>
              </p>
              <ul className="pills">
                {s.capabilities.split(" · ").map(c => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <Link className="link-arrow" href={`/contact?service=${s.id}`}>
                {s.ctaLabel} <ArrowUpRight aria-hidden="true" />
                <span className="sr-only">: {s.title}</span>
              </Link>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
}
