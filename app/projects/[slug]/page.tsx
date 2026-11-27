import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { projects, siteUrl } from "../../data";
import { ProjectVisual } from "../../project-visual";

export const instant = false;
export async function generateStaticParams() { return projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) return { title: "Project" };
  return { title: `${p.title} · ${p.category}`, description: p.summary, alternates: { canonical: `/projects/${p.slug}` }, openGraph: { title: p.title, description: p.summary, url: `/projects/${p.slug}`, images: ["/opengraph-image"] } };
}

function Block({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return <section className="block"><span className="label">{label}</span><div><h2>{title}</h2>{children}</div></section>;
}
const List = ({ items }: { items: string[] }) => <ul>{items.map(x => <li key={x}>{x}</li>)}</ul>;

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();
  const group = projects.filter(x => x.group === p.group);
  const related = group.filter(x => x !== p).slice(0, 2);
  const jsonLd = { "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.summary, url: `${siteUrl}/projects/${p.slug}`, keywords: p.stack.join(", "), author: { "@type": "Person", name: "Mansoureh Esmaeili", url: siteUrl } };

  return <main id="top">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    <section className="page-hero wrap">
      <Link className="back" href="/projects"><ArrowLeft size={16} aria-hidden="true" /> All projects</Link>
      <p className="eyebrow">{p.group === "professional" ? `${p.category} · ${p.company}` : p.category}</p>
      <h1 className="display">{p.title}</h1>
      <p>{p.summary}</p>
      {p.links && <p className="case-links">{p.links.map(l => <a key={l.href} className="btn btn-mint" href={l.href} target="_blank" rel="noreferrer">{l.label} <ArrowUpRight aria-hidden="true" /></a>)}</p>}
    </section>
    <div className="wrap">
      <div className="case-visual"><ProjectVisual project={p} index={group.indexOf(p)} /></div>
      <dl className="facts">
        <div><dt>Category</dt><dd>{p.category}</dd></div>
        <div><dt>Context</dt><dd>{p.company}</dd></div>
        <div><dt>Status</dt><dd>{p.status.label}</dd></div>
        <div><dt>Role</dt><dd>{p.role}</dd></div>
      </dl>
    </div>
    <div className="wrap page-content" style={{ marginTop: 72 }}>
      <Block label="01 · Overview" title="Overview"><p>{p.overview}</p></Block>
      {(p.problem || p.objectives) && <Block label="02 · Problem" title="Problem and objectives">{p.problem && <p>{p.problem}</p>}{p.objectives && <List items={p.objectives} />}</Block>}
      <Block label="03 · Role" title={p.roleLabel ?? "My role"}><List items={p.roleDetail} /></Block>
      {p.decisions && <Block label="04 · Architecture" title="Architecture and design decisions">
        <div className="decisions">{p.decisions.map(d => <div key={d.title}><h3>{d.title}</h3><p>{d.text}</p></div>)}</div>
      </Block>}
      {p.implementation && <Block label="05 · Implementation" title="Implementation details"><List items={p.implementation} /></Block>}
      {p.challenges && <Block label="06 · Challenges" title="Challenges and solutions">
        <div className="decisions">{p.challenges.map(c => <div key={c.challenge}><h3>{c.challenge}</h3><p>{c.solution}</p></div>)}</div>
      </Block>}
      {p.planned && <Block label="Planned scope" title="Product vision">
        <p className="note">Planned, not yet built. These capabilities describe where the product is going; none is presented as a finished feature.</p>
        <ul className="pills">{p.planned.map(x => <li key={x}>Planned · {x}</li>)}</ul>
      </Block>}
      <Block label="07 · Status" title={p.status.label}><p className={p.group === "professional" ? "note" : undefined}>{p.status.text}</p></Block>
      <Block label="08 · Technologies" title="Technologies used"><ul className="pills">{p.stack.map(t => <li key={t}>{t}</li>)}</ul></Block>
      <Block label="09 · Related" title="Related projects">
        <ul className="related">{related.map(r => <li key={r.slug}><Link className="link-arrow" href={`/projects/${r.slug}`}>{r.title} <ArrowUpRight aria-hidden="true" /></Link><span>{r.category}</span></li>)}</ul>
      </Block>
      <Block label="10 · Contact" title="Interested in this kind of work?">
        <p>I can walk through the engineering decisions and how they might apply to your product or team.</p>
        <Link className="btn btn-coral" href="/contact">Let’s work together <ArrowUpRight aria-hidden="true" /></Link>
      </Block>
    </div>
  </main>;
}
