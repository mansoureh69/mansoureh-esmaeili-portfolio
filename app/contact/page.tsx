import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "../components";
import { contact, services } from "../data";

export const metadata: Metadata = { title: "Contact", description: "Contact Mansoureh Esmaeili about a software project, a website, backend and API work, or an engineering role.", alternates: { canonical: "/contact" } };

const mail = (subject: string) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

/* Reads ?service= from the services links to prefill the email subject. */
async function ProjectButton({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const match = services.find(s => s.id === service);
  return <>
    {match && <p><strong>Selected service:</strong> {match.title}</p>}
    <a className="btn btn-coral" href={mail(match ? `Project inquiry: ${match.title}` : "Project inquiry")}>Email about a project <ArrowUpRight aria-hidden="true" /></a>
  </>;
}

export default function Contact({ searchParams }: PageProps<"/contact">) {
  return <main id="top"><PageHero eyebrow="Contact" title="Have an interesting problem to solve?" description="Let’s turn your next idea into something meaningful. A short note about the context is enough to get started." />
    <div className="wrap page-content">
      <div className="contact-options">
        <article className="contact-option"><span className="eyebrow">For businesses & founders</span><h2>Discuss a project</h2><p>Share the problem, the current stage, and what kind of help you need. We can then decide whether there’s a useful fit.</p>
          <Suspense fallback={<a className="btn btn-coral" href={mail("Project inquiry")}>Email about a project <ArrowUpRight aria-hidden="true" /></a>}><ProjectButton searchParams={searchParams} /></Suspense>
        </article>
        <article className="contact-option"><span className="eyebrow">For recruiters & hiring teams</span><h2>Discuss an engineering role</h2><p>Send the role, team context, and the engineering challenges you’re hiring for. I’ll respond directly.</p><a className="btn btn-coral" href={mail("Engineering opportunity")}>Email about a role <ArrowUpRight aria-hidden="true" /></a></article>
      </div>
      <section className="block" style={{ marginTop: 80 }}><span className="label">Elsewhere</span><div><h2>Find me online.</h2><p><a className="link-arrow" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight aria-hidden="true" /></a></p><p><a className="link-arrow" href={contact.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight aria-hidden="true" /></a></p><p><a className="link-arrow" href={`mailto:${contact.email}`}>{contact.email}</a></p><p>There is no contact form: email goes straight to me, with no third-party form service storing your message.</p></div></section>
    </div>
  </main>;
}
