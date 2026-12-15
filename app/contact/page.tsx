import type { Metadata } from "next";
import { Suspense } from "react";
import { ArrowUpRight, Download } from "lucide-react";
import { PageHero } from "../components";
import { contact, cvPath, positioning, services } from "../data";
import { hasCv } from "../cv";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mansoureh Esmaeili regarding Senior Software Engineer / Backend .NET roles, custom digital product development, or AI business workflow automation.",
  alternates: { canonical: "/contact" },
};

const mail = (subject: string) => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}`;

/* Reads ?service= or ?audience= from links to prefill the email subject cleanly. */
async function ProjectButton({
  searchParams,
}: {
  searchParams: Promise<{ service?: string | string[]; audience?: string | string[] }>;
}) {
  const { service, audience } = await searchParams;
  const match = services.find(s => s.id === service);
  const subject = match
    ? `Project inquiry: ${match.title}`
    : audience === "business"
      ? "Business solution / digital product inquiry"
      : "Project inquiry";

  return (
    <>
      {match && (
        <p>
          <strong>Selected service:</strong> {match.title}
        </p>
      )}
      <a className="btn btn-coral" href={mail(subject)}>
        Email about a project <ArrowUpRight aria-hidden="true" />
      </a>
    </>
  );
}

export default function Contact({ searchParams }: PageProps<"/contact">) {
  return (
    <main id="top">
      <PageHero
        eyebrow="Contact"
        title="Let’s build something reliable together."
        description={`${positioning.availability}. A short note describing your team, product stage, or workflow bottleneck is all we need to start.`}
      />
      <div className="wrap page-content">
        <div className="contact-options">
          <article className="contact-option">
            <span className="eyebrow">For businesses &amp; founders</span>
            <h2>Discuss a product or automation project</h2>
            <p>
              Looking for custom software, a high-converting website, or practical AI workflow automation? Share your
              goals and current constraints—you’ll work directly with me.
            </p>
            <Suspense
              fallback={
                <a className="btn btn-coral" href={mail("Project inquiry")}>
                  Email about a project <ArrowUpRight aria-hidden="true" />
                </a>
              }
            >
              <ProjectButton searchParams={searchParams} />
            </Suspense>
          </article>

          <article className="contact-option">
            <span className="eyebrow">For recruiters &amp; hiring teams</span>
            <h2>Discuss a Senior Software Engineer role</h2>
            <p>
              Hiring for a remote Senior .NET / Backend or Full-Stack role? Share the team structure, tech stack, and
              problems you’re tackling, and I’ll reply directly.
            </p>
            <div className="case-links" style={{ marginTop: 0 }}>
              <a className="btn btn-coral" href={mail("Senior Software Engineer opportunity")}>
                Email about a role <ArrowUpRight aria-hidden="true" />
              </a>
              {hasCv && (
                <a className="btn btn-white" href={cvPath} download>
                  Download CV <Download aria-hidden="true" />
                </a>
              )}
            </div>
          </article>
        </div>

        <section className="block" style={{ marginTop: 80 }}>
          <span className="label">Direct channels</span>
          <div>
            <h2>Reach out directly.</h2>
            <p>
              <a className="link-arrow" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
            </p>
            <p>
              <a className="link-arrow" href={contact.linkedin} target="_blank" rel="noreferrer">
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
            </p>
            <p>
              <a className="link-arrow" href={contact.github} target="_blank" rel="noreferrer">
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            </p>
            <p>
              Email opens straight to my inbox—no third-party form storage or automated agency intake.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
