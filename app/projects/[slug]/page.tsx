import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
import { positioning, projects, siteUrl } from "../../data";
import { ProjectGallery, ProjectVisual } from "../../project-visual";

export const instant = false;

export async function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) return { title: "Project" };
  return {
    title: `${p.title} · ${p.classification}`,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: {
      title: `${p.title} | ${positioning.name}`,
      description: p.summary,
      url: `/projects/${p.slug}`,
      images: ["/opengraph-image"],
    },
  };
}

function Block({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <section className="block">
      <span className="label">{label}</span>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul>
    {items.map(x => (
      <li key={x}>{x}</li>
    ))}
  </ul>
);

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();

  const group = projects.filter(x => x.group === p.group);
  const related = group.filter(x => x !== p).slice(0, 2);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: p.title,
    description: p.summary,
    url: `${siteUrl}/projects/${p.slug}`,
    keywords: p.stack.join(", "),
    inLanguage: "en",
    author: { "@type": "Person", name: positioning.name, url: siteUrl },
  };

  let step = 1;
  const nextLabel = (name: string) => `${String(step++).padStart(2, "0")} · ${name}`;

  return (
    <main id="top">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="page-hero wrap">
        <Link className="back" href="/projects">
          <ArrowLeft size={16} aria-hidden="true" /> All projects
        </Link>
        <p className="eyebrow">
          {p.classification} · {p.company}
          {p.period ? ` · ${p.period}` : ""}
        </p>
        <h1 className="display">{p.title}</h1>
        <p>{p.summary}</p>
        {p.links && (
          <p className="case-links">
            {p.links.map(l => (
              <a key={l.href} className="btn btn-mint" href={l.href} target="_blank" rel="noreferrer">
                {l.label} <ArrowUpRight aria-hidden="true" />
              </a>
            ))}
          </p>
        )}
      </section>

      <div className="wrap">
        <div className="case-visual">
          <ProjectVisual project={p} index={group.indexOf(p)} />
        </div>
        {p.gallery && p.gallery.length > 0 && <ProjectGallery items={p.gallery} />}
        <dl className="facts">
          <div>
            <dt>Classification</dt>
            <dd>{p.classification}</dd>
          </div>
          <div>
            <dt>Context</dt>
            <dd>{p.period ? `${p.company} (${p.period})` : p.company}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{p.status.label}</dd>
          </div>
          <div>
            <dt>Role</dt>
            <dd>{p.role}</dd>
          </div>
        </dl>
      </div>

      <div className="wrap page-content" style={{ marginTop: 72 }}>
        <Block label={nextLabel("Overview")} title="Project overview">
          <p>{p.overview}</p>
        </Block>

        {p.problem && (
          <Block label={nextLabel("Business problem")} title="Business problem">
            <p>{p.problem}</p>
          </Block>
        )}

        {p.objectives && (
          <Block label={nextLabel("Objectives")} title="Objectives">
            <List items={p.objectives} />
          </Block>
        )}

        <Block label={nextLabel("My role")} title={p.roleLabel ?? "My role"}>
          <List items={p.roleDetail} />
        </Block>

        {p.scopeItems && (
          <Block label={nextLabel("Service scope")} title="Service scope">
            <ul className="pills">
              {p.scopeItems.map(item => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Block>
        )}

        <Block label={nextLabel("Technologies")} title="Technologies & capabilities">
          <ul className="pills">
            {p.stack.map(t => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Block>

        {p.implementation && (
          <Block label={nextLabel("Implementation")} title="Implementation">
            <List items={p.implementation} />
          </Block>
        )}

        {p.challenges && (
          <Block label={nextLabel("Challenges")} title="Engineering challenges">
            <div className="decisions">
              {p.challenges.map(c => (
                <div key={c.challenge}>
                  <h3>{c.challenge}</h3>
                  <p>{c.solution}</p>
                </div>
              ))}
            </div>
          </Block>
        )}

        {p.decisions && (
          <Block label={nextLabel("Key decisions")} title="Architecture & key decisions">
            <div className="decisions">
              {p.decisions.map(d => (
                <div key={d.title}>
                  <h3>{d.title}</h3>
                  <p>{d.text}</p>
                </div>
              ))}
            </div>
          </Block>
        )}

        <Block label={nextLabel("Current status")} title={p.status.label}>
          <p className={p.group === "professional" ? "note" : undefined}>{p.status.text}</p>
          {p.notYetImplemented && p.notYetImplemented.length > 0 && (
            <>
              <h3 style={{ marginTop: 24 }}>Not yet implemented (explicitly out of current scope)</h3>
              <ul className="pills">
                {p.notYetImplemented.map(item => (
                  <li key={item}>Pending · {item}</li>
                ))}
              </ul>
            </>
          )}
        </Block>

        {p.lessonsLearned && (
          <Block label={nextLabel("Lessons learned")} title="Lessons learned">
            <List items={p.lessonsLearned} />
          </Block>
        )}

        <Block label="Related" title="Related case studies">
          <ul className="related">
            {related.map(r => (
              <li key={r.slug}>
                <Link className="link-arrow" href={`/projects/${r.slug}`}>
                  {r.title} <ArrowUpRight aria-hidden="true" />
                </Link>
                <span>{r.classification}</span>
              </li>
            ))}
          </ul>
        </Block>

        <Block label="Next step" title="Interested in working together?">
          <p>
            I can walk through the architecture decisions, trade-offs, and how a similar approach could support your
            team or product.
          </p>
          <Link className="btn btn-coral" href="/contact">
            Let’s Work Together <ArrowUpRight aria-hidden="true" />
          </Link>
        </Block>
      </div>
    </main>
  );
}
