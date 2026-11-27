import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "../components";
import { projects, type Project } from "../data";
import { ProjectVisual } from "../project-visual";

export const metadata: Metadata = { title: "Projects", description: "Independent work, including an ecommerce platform on .NET 10 and CoachMind, plus professional case studies across booking, integrations, and operational systems.", alternates: { canonical: "/projects" } };

function Grid({ title, items }: { title: string; items: Project[] }) {
  return <section aria-label={title}><h2 className="project-index-title">{title}</h2><ul className="project-index">{items.map((p, i) => <li className="tile" key={p.slug}>
    <Link href={`/projects/${p.slug}`}><ProjectVisual project={p} index={i} /><span className="tile-copy"><small>{p.category} · {p.company}</small><strong>{p.title}</strong><span className="muted">{p.summary}</span></span></Link>
  </li>)}</ul></section>;
}

export default function Projects() {
  return <main id="top"><PageHero eyebrow="Selected work" title="The thinking behind the software." description="Independent work and professional contributions. Each entry states the problem, my responsibilities, and the technical choices that are documented." />
    <div className="wrap page-content">
      <Grid title="Independent work" items={projects.filter(p => p.group === "independent")} />
      <Grid title="From professional roles" items={projects.filter(p => p.group === "professional")} />
    </div>
  </main>;
}
