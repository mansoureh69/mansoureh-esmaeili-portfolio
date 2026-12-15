import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { PageHero } from "../components";
import { aboutContent, cvPath, positioning } from "../data";
import { hasCv } from "../cv";
import { ExperienceTimeline } from "../experience-timeline";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mansoureh Esmaeili — Senior Software Engineer & AI Solutions Builder with 8+ years of experience across .NET backend systems, full-stack web engineering, and AI-powered business workflows.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <main id="top">
      <PageHero eyebrow="About" title={aboutContent.headline} description={aboutContent.lede} />
      <div className="wrap page-content">
        <section className="block">
          <span className="label">Engineering mindset</span>
          <div>
            <h2>Start with the problem, engineer for the long term.</h2>
            {aboutContent.paragraphs.map(p => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="block">
          <span className="label">Software + AI</span>
          <div>
            <h2>Experienced software engineer first; AI builder by extension.</h2>
            <p>
              AI tools accelerate delivery when paired with sound engineering judgment—clear domain boundaries, strict
              review, automated tests, and human accountability. My core foundation remains backend engineering and
              system design (70%), while applying AI automation and LLM workflows (30%) where they solve genuine
              business bottlenecks.
            </p>
            <p>
              Active areas of deeper study include distributed systems concepts, Model Context Protocol (MCP),
              retrieval-augmented generation (RAG), and structured business workflow automation.
            </p>
          </div>
        </section>

        <section className="block" id="experience">
          <span className="label">Career timeline</span>
          <div>
            <h2>Professional experience across international &amp; enterprise teams.</h2>
            <p>
              Dates and roles reflect my latest CV. Independent engineering projects and productized work are kept
              separate in the <Link className="inline-link" href="/projects">Projects archive</Link>.
            </p>
          </div>
        </section>
        <ExperienceTimeline />

        <section className="block" style={{ marginTop: 64 }}>
          <span className="label">What’s next</span>
          <div>
            <h2>{positioning.availability}.</h2>
            <p>
              Looking for a Senior Software Engineer for your backend or full-stack team, or an experienced engineer to
              design a custom digital product or AI workflow? Let’s talk.
            </p>
            <div className="case-links">
              <Link className="btn btn-coral" href="/contact">
                Let’s Work Together <ArrowUpRight aria-hidden="true" />
              </Link>
              {hasCv && (
                <a className="btn btn-mint" href={cvPath} download>
                  Download CV <Download aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
