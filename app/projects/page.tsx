import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components";
import { projects, type Project } from "../data";
import { ProjectVisual } from "../project-visual";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Independent engineering work including a .NET 10 Modular Monolith Ecommerce Platform and CoachMind Personal Brand & Digital Growth, alongside commercial case studies at Bent Oak Systems, GenX, Total e Integrated, and FuSoft.",
  alternates: { canonical: "/projects" },
};

function Grid({ title, subtitle, items }: { title: string; subtitle: string; items: Project[] }) {
  return (
    <section aria-label={title} className="project-group">
      <div className="project-group-head">
        <h2 className="project-index-title">{title}</h2>
        <p className="muted">{subtitle}</p>
      </div>
      <ul className="project-index">
        {items.map((p, i) => (
          <li className="tile" key={p.slug}>
            <Link href={`/projects/${p.slug}`}>
              <ProjectVisual project={p} index={i} />
              <span className="tile-copy">
                <small>
                  {p.classification} · {p.company}
                  {p.period ? ` · ${p.period}` : ""}
                </small>
                <strong>{p.title}</strong>
                <span className="muted">{p.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Projects() {
  return (
    <main id="top">
      <PageHero
        eyebrow="Selected work"
        title="Case studies grounded in real engineering."
        description="Independent projects, productized service delivery, and commercial engineering roles. Every case study states its true status, technical scope, and verifiable evidence."
      />
      <div className="wrap page-content">
        <Grid
          title="Independent projects & productized work"
          subtitle="Public repositories, live builds, and structured productized offerings."
          items={projects.filter(p => p.group === "independent")}
        />
        <Grid
          title="From professional roles"
          subtitle="Documented engineering responsibilities from commercial roles, respecting employer confidentiality."
          items={projects.filter(p => p.group === "professional")}
        />
      </div>
    </main>
  );
}
