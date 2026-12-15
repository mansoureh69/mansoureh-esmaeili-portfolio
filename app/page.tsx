import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import type { CSSProperties } from "react";
import {
  aboutContent,
  approachSteps,
  contact,
  cvPath,
  learningNote,
  pathways,
  positioning,
  projects,
  services,
} from "./data";
import { hasCv } from "./cv";
import { ExperienceTimeline } from "./experience-timeline";
import { ExpertiseExplorer } from "./expertise-explorer";
import { ProjectVisual } from "./project-visual";
import { ScrollScenes } from "./scroll-scenes";
import portrait from "../public/images/portfolio-image.png";

const featured = projects.filter(p => p.group === "independent");
const professional = projects.filter(p => p.group === "professional");
const external = { target: "_blank", rel: "noreferrer" } as const;

export default function Home() {
  return (
    <main id="top">
      <ScrollScenes />

      {/* Section 1 — Hero */}
      <section className="hero" data-hero aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{positioning.name}</p>
            <p className="hero-role">{positioning.role}</p>
            <h1 id="hero-title" className="display">
              <span className="line">
                <span>I build digital</span>
              </span>
              <span className="line">
                <span>products that solve</span>
              </span>
              <span className="line">
                <span>
                  <em>real problems.</em>
                </span>
              </span>
            </h1>
            <p className="hero-brand-line">{positioning.coreMessage}</p>
            <p className="lede">{positioning.heroSummary}</p>
            <div className="hero-actions">
              <Link className="btn btn-coral" href="#work">
                Explore My Work <ArrowDown aria-hidden="true" />
              </Link>
              <Link className="btn btn-mint" href="/contact">
                Let’s Work Together <ArrowUpRight aria-hidden="true" />
              </Link>
              {hasCv && (
                <a className="btn btn-white" href={cvPath} download>
                  Download CV <Download aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="hero-social">
              <a href={contact.linkedin} {...external}>
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={contact.github} {...external}>
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={`mailto:${contact.email}`}>
                Email <ArrowUpRight aria-hidden="true" />
              </a>
            </p>
          </div>

          <div className="hero-visual">
            <span className="orb orb-a" aria-hidden="true" />
            <span className="orb orb-b" aria-hidden="true" />
            <figure className="hero-portrait">
              <Image
                src={portrait}
                alt="Portrait of Mansoureh Esmaeili, Senior Software Engineer and AI Solutions Builder"
                fill
                priority
                sizes="(max-width: 1023px) 80vw, 36vw"
                placeholder="blur"
              />
              <figcaption className="hero-portrait-caption">
                <span>Backend · System Design · Full-Stack · AI Workflows</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Proof strip */}
      <div className="proof" aria-label="At a glance">
        <div className="wrap proof-grid">
          <div>
            <strong>8+</strong>
            <span>years of software engineering across enterprise &amp; product systems</span>
          </div>
          <div>
            <strong>.NET · Web</strong>
            <span>backend architecture, APIs, and full-stack product delivery</span>
          </div>
          <div>
            <strong>
              <span className="dot-live" aria-hidden="true" />
            </strong>
            <span>{positioning.availability}</span>
          </div>
        </div>
      </div>

      {/* Section 2 — Selected Work */}
      <section className="section work-intro" id="work" aria-labelledby="work-title">
        <div className="wrap section-head" data-reveal>
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 id="work-title" className="display">
              Engineering &amp; product <em>case studies.</em>
            </h2>
          </div>
          <p>
            Independent engineering projects and productized service work first, followed by commercial roles. Each
            project clearly separates implemented scope, architecture decisions, and confidential work.
          </p>
        </div>

        <div className="gallery" data-gallery>
          <ol className="gallery-track" aria-label="Featured projects">
            {featured.map((project, index) => (
              <li className="panel" key={project.slug}>
                <div className="panel-copy">
                  <div className="panel-meta">
                    <span className="panel-index">
                      {String(index + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}
                    </span>
                    <span className={`class-badge class-${project.group}`}>{project.classification}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <p className="panel-status">
                    <span aria-hidden="true" />
                    {project.status.label}
                  </p>
                  <ul className="tags" aria-label="Technology">
                    {project.stack.slice(0, 6).map(tag => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                  <Link className="link-arrow" href={`/projects/${project.slug}`}>
                    Read the case study <ArrowUpRight aria-hidden="true" />
                    <span className="sr-only">: {project.title}</span>
                  </Link>
                </div>
                <ProjectVisual project={project} index={index} />
              </li>
            ))}
            <li className="panel-end">
              <span className="class-badge">Commercial &amp; independent</span>
              <h3>Explore the complete project archive.</h3>
              <p>
                Detailed case studies covering .NET 10 modular architecture, personal-brand digital growth, and
                commercial engineering roles across Bent Oak Systems, GenX, Total e Integrated, and FuSoft.
              </p>
              <Link className="btn btn-coral" href="/projects">
                All case studies <ArrowUpRight aria-hidden="true" />
              </Link>
            </li>
          </ol>
        </div>

        <div className="wrap">
          <div className="case-list-title" data-reveal>
            <div>
              <h3>From professional roles</h3>
              <p className="muted">Commercial systems delivered with international and distributed engineering teams.</p>
            </div>
            <Link className="link-arrow" href="/projects">
              View all projects <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
          <ul className="case-list">
            {professional.map((project, index) => (
              <li className="case-row" key={project.slug} data-reveal>
                <Link href={`/projects/${project.slug}`}>
                  <span className="num">P/{String(index + 1).padStart(2, "0")}</span>
                  <strong>{project.title}</strong>
                  <span className="co">
                    {project.company}
                    {project.period && <small>{project.period}</small>}
                  </span>
                  <span className="stack">{project.stack.slice(0, 4).join(" · ")}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Section 3 — Engineering Expertise */}
      <section className="section expertise" id="expertise" aria-labelledby="expertise-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Engineering expertise</p>
              <h2 id="expertise-title" className="display">
                Backend depth, <em>full-stack</em> delivery.
              </h2>
            </div>
            <p>
              70% core software engineering and system design, complemented by 30% AI-powered workflows and digital
              product solutions—with production experience kept distinct from active exploration.
            </p>
          </div>
          <ExpertiseExplorer />
          <p className="learning" data-reveal>
            <span className="eyebrow">Experience vs. exploration</span>
            <span>{learningNote}</span>
          </p>
        </div>
      </section>

      {/* Section 4 — Professional Experience */}
      <section className="section career" id="career" aria-labelledby="career-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Professional experience</p>
              <h2 id="career-title" className="display">
                Career built on <em>real-world</em> systems.
              </h2>
            </div>
            <p>
              Eight-plus years across booking, payments, retail, POS, scheduling, inventory, accounting, and HR
              platforms. Employment history below is kept strictly separate from independent projects.
            </p>
          </div>
          <div className="career-list" data-career>
            <span className="career-rail" aria-hidden="true">
              <i />
            </span>
            <ExperienceTimeline />
          </div>
        </div>
      </section>

      {/* Section 5 — My Approach */}
      <section className="section approach" id="approach" aria-labelledby="approach-title">
        <div className="wrap approach-grid">
          <div className="approach-sticky">
            <p className="eyebrow">My approach</p>
            <h2 id="approach-title" className="display">
              Thoughtful decisions. <em>Reliable</em> software.
            </h2>
            <p className="flow" aria-hidden="true">
              01 Understand → 02 Architect → 03 Build → 04 Improve
            </p>
          </div>
          <div className="steps" data-steps>
            <span className="steps-rail" aria-hidden="true">
              <i />
            </span>
            <ol>
              {approachSteps.map((step, index) => (
                <li className="step" key={step.title} style={{ "--tone": step.tone } as CSSProperties}>
                  <span className="n">0{index + 1}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Section 6 — About */}
      <section className="section about" id="about" aria-labelledby="about-title">
        <div className="wrap about-grid">
          <figure className="portrait" data-reveal>
            <Image
              src={portrait}
              alt="Mansoureh Esmaeili"
              fill
              sizes="(max-width: 547px) calc(100vw - 40px), (max-width: 1023px) 460px, 40vw"
              placeholder="blur"
            />
            <figcaption className="portrait-tag">
              {positioning.name} · {positioning.shortRole}
            </figcaption>
          </figure>
          <div className="about-copy">
            <p className="eyebrow">{aboutContent.eyebrow}</p>
            <h2 id="about-title" className="display">
              Curious by nature. <em>Engineer</em> by practice.
            </h2>
            <p className="lede">{aboutContent.lede}</p>
            {aboutContent.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <Link className="link-arrow" href="/about">
              More about how I work <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 7 — Services */}
      <section className="section services-home" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head" data-reveal>
            <div>
              <p className="eyebrow">Services &amp; collaboration</p>
              <h2 id="services-title" className="display">
                Work directly with a <em>senior engineer.</em>
              </h2>
            </div>
            <p>
              Whether you are hiring for a remote engineering team or building a digital product for your business,
              every engagement starts with clear requirements and honest technical scope.
            </p>
          </div>

          <div className="pathways-grid" data-reveal>
            {pathways.map(pathway => (
              <article className="pathway-card" key={pathway.id}>
                <p className="eyebrow">{pathway.eyebrow}</p>
                <h3>{pathway.title}</h3>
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

          <ul className="service-rows">
            {services.map(s => (
              <li key={s.id} data-reveal>
                <Link href={`/services#${s.id}`}>
                  <div>
                    <small className="service-aud">{s.audience}</small>
                    <strong>{s.title}</strong>
                  </div>
                  <span>{s.problem}</span>
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
          <p className="services-more">
            <Link className="link-arrow" href="/services">
              See scope, capabilities &amp; deliverables <ArrowUpRight aria-hidden="true" />
            </Link>
          </p>
        </div>
      </section>

      {/* Section 8 — Contact */}
      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact-card" data-reveal>
            <span className="contact-glow" aria-hidden="true" data-glow />
            <p className="eyebrow">Contact</p>
            <h2 id="contact-title" className="display">
              Let’s build something reliable together.
            </h2>
            <p className="lede">
              Open to international remote Senior Software Engineer roles and selective product or AI-workflow
              engagements. Reach out directly—no agency middlemen.
            </p>
            <div className="contact-actions">
              <a className="btn btn-coral" href={`mailto:${contact.email}?subject=Project%20inquiry`}>
                Start a project <ArrowUpRight aria-hidden="true" />
              </a>
              <a className="btn btn-white" href={`mailto:${contact.email}?subject=Engineering%20opportunity`}>
                Hiring? Let’s talk <ArrowUpRight aria-hidden="true" />
              </a>
              {hasCv && (
                <a className="btn btn-mint" href={cvPath} download>
                  Download CV <Download aria-hidden="true" />
                </a>
              )}
            </div>
            <p className="contact-links">
              <a className="contact-mail" href={`mailto:${contact.email}`}>
                {contact.email}
              </a>
              <a href={contact.linkedin} {...external}>
                LinkedIn <ArrowUpRight aria-hidden="true" />
              </a>
              <a href={contact.github} {...external}>
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
              <Link href="/contact">
                Contact options <ArrowUpRight aria-hidden="true" />
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
