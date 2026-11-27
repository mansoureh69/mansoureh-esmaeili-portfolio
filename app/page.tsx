import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import type { CSSProperties } from "react";
import { contact, cvPath, learning, projects, services } from "./data";
import { hasCv } from "./cv";
import { ExperienceTimeline } from "./experience-timeline";
import { ExpertiseExplorer } from "./expertise-explorer";
import { ProjectVisual } from "./project-visual";
import { ScrollScenes } from "./scroll-scenes";
import portrait from "../public/images/portfolio-image.png";

const featured = projects.filter(p => p.group === "independent");
const professional = projects.filter(p => p.group === "professional");

const principles = [
  ["Understand the problem", "Start from the business need, the people using the software, and the constraints, not from a favourite technology."],
  ["Choose the architecture", "Pick boundaries and patterns that fit the size of the problem, and record why they were chosen."],
  ["Build reliably", "Clear contracts, validated input, and tests around the behaviour that matters most."],
  ["Improve quality", "Investigate defects, refine code and queries, and leave the system easier to change."],
];

const steps = [
  { title: "Understand", tone: "var(--mint)", text: "Clarify business requirements, users, and constraints before choosing a solution." },
  { title: "Architect", tone: "var(--pink)", text: "Design a maintainable architecture with clear domain boundaries and documented technical decisions." },
  { title: "Build", tone: "var(--blue)", text: "Implement reliable APIs, data models, integrations, and user experiences." },
  { title: "Improve", tone: "var(--coral)", text: "Test, optimise, and maintain, with continuous improvement after release." },
];

function Words({ text }: { text: string }) {
  return text.split(" ").map((word, i) => <span key={i}><span className="word">{word}</span>{" "}</span>);
}

const external = { target: "_blank", rel: "noreferrer" } as const;

export default function Home() {
  return <main id="top">
    <ScrollScenes />

    <section className="hero" data-hero aria-labelledby="hero-title">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Mansoureh Esmaeili</p>
          <p className="hero-role">Senior Software Engineer <span aria-hidden="true">|</span> Backend-Focused Full-Stack Developer</p>
          <h1 id="hero-title" className="display">
            <span className="line"><span>I build the systems</span></span>
            <span className="line"><span>behind <em>meaningful</em></span></span>
            <span className="line"><span>digital products.</span></span>
          </h1>
          <p className="lede">From backend architecture and APIs to polished user interfaces, I turn complex business requirements into reliable, maintainable software.</p>
          <div className="hero-actions">
            <Link className="btn btn-coral" href="#work">Explore my work <ArrowDown aria-hidden="true" /></Link>
            {hasCv
              ? <a className="btn btn-mint" href={cvPath} download>Download CV <Download aria-hidden="true" /></a>
              : <Link className="btn btn-mint" href="/contact">Let’s work together <ArrowUpRight aria-hidden="true" /></Link>}
          </div>
          <p className="hero-social">
            <a href={contact.linkedin} {...external}>LinkedIn <ArrowUpRight aria-hidden="true" /></a>
            <a href={contact.github} {...external}>GitHub <ArrowUpRight aria-hidden="true" /></a>
          </p>
        </div>
        <div className="hero-visual">
          <span className="orb orb-a" aria-hidden="true" />
          <span className="orb orb-b" aria-hidden="true" />
          <figure className="hero-portrait">
            <Image src={portrait} alt="Portrait of Mansoureh Esmaeili" fill priority sizes="(max-width: 1023px) 80vw, 36vw" placeholder="blur" />
          </figure>
          <span className="hero-card hero-card-1" aria-hidden="true"><strong>Backend systems</strong>C# / .NET / ASP.NET Core</span>
          <span className="hero-card hero-card-3" aria-hidden="true"><strong>Product interfaces</strong>React / Next.js</span>
        </div>
      </div>
      <a className="scroll-cue" href="#philosophy" aria-label="Scroll to the next section"><span aria-hidden="true">Scroll</span><i aria-hidden="true" /></a>
    </section>

    <div className="proof" aria-label="At a glance">
      <div className="wrap">
        <div><strong>8+</strong><span>years building enterprise software</span></div>
        <div><strong>Backend-first</strong><span>full-stack, from APIs and data to the interface</span></div>
        <div><strong><span className="dot-live" aria-hidden="true" /></strong><span>Open to international remote roles and freelance projects</span></div>
      </div>
    </div>

    <section className="section philosophy" id="philosophy" aria-labelledby="philosophy-title">
      <div className="wrap philosophy-inner">
        <p className="eyebrow">Philosophy</p>
        <div>
          <h2 id="philosophy-title" className="display" data-split>
            <span className="line"><span>Great software</span></span>
            <span className="line"><span>isn’t just written.</span></span>
          </h2>
          <p className="philosophy-sub" data-words>
            <span className="word">It’s</span> <mark className="word">understood,</mark> <mark className="word">architected,</mark> <mark className="word">designed,</mark> <Words text="and" /> <mark className="word">continuously improved.</mark>
          </p>
          <div className="philosophy-notes">{principles.map(([title, text], i) => <article key={title} data-reveal><span className="n">0{i + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
        </div>
      </div>
    </section>

    <section className="section work-intro" id="work" aria-labelledby="work-title">
      <div className="wrap section-head" data-reveal>
        <div><p className="eyebrow">Selected work</p><h2 id="work-title" className="display">Ideas, <em>architected.</em></h2></div>
        <p>Independent projects first, then work from professional roles. Each entry states its real status; visuals are illustrations until screenshots are published.</p>
      </div>
      <div className="gallery" data-gallery>
        <ol className="gallery-track" aria-label="Featured projects">
          {featured.map((project, index) => <li className="panel" key={project.slug}>
            <div className="panel-copy">
              <span className="panel-index">{String(index + 1).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}</span>
              <span className="panel-type">{project.category}</span>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <p className="panel-status"><span aria-hidden="true" />{project.status.label}</p>
              <ul className="tags" aria-label="Technology">{project.stack.map(tag => <li key={tag}>{tag}</li>)}</ul>
              <Link className="link-arrow" href={`/projects/${project.slug}`}>Read the case study <ArrowUpRight aria-hidden="true" /><span className="sr-only">: {project.title}</span></Link>
            </div>
            <ProjectVisual project={project} index={index} />
          </li>)}
          <li className="panel-end">
            <h3>Professional work, documented with care.</h3>
            <p>Booking platforms, integrations, and operational systems from my roles at Bent Oak Systems, Total e Integrated, and FuSoft.</p>
            <Link className="btn btn-coral" href="/projects">All case studies <ArrowUpRight aria-hidden="true" /></Link>
          </li>
        </ol>
      </div>
      <div className="wrap">
        <div className="case-list-title" data-reveal><h3>From professional roles</h3><Link className="link-arrow" href="/projects">View all projects <ArrowUpRight aria-hidden="true" /></Link></div>
        <ul className="case-list">{professional.map((project, index) => <li className="case-row" key={project.slug} data-reveal>
          <Link href={`/projects/${project.slug}`}>
            <span className="num">P/{String(index + 1).padStart(2, "0")}</span>
            <strong>{project.title}</strong>
            <span className="co">{project.company}</span>
            <span className="stack">{project.stack.join(" · ")}</span>
            <ArrowUpRight aria-hidden="true" />
          </Link>
        </li>)}</ul>
      </div>
    </section>

    <section className="section expertise" id="expertise" aria-labelledby="expertise-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div><p className="eyebrow">Expertise</p><h2 id="expertise-title" className="display">Engineering across the <em>stack.</em></h2></div>
          <p>Backend engineering is the centre of my work, supported by architecture, data, and the frontend frameworks that bring products to people.</p>
        </div>
        <ExpertiseExplorer />
        <p className="learning" data-reveal><span className="eyebrow">Currently exploring</span><span>{learning} These are areas of ongoing study and personal experimentation, kept separate from the professional experience above.</span></p>
      </div>
    </section>

    <section className="section approach" id="approach" aria-labelledby="approach-title">
      <div className="wrap approach-grid">
        <div className="approach-sticky">
          <p className="eyebrow">Engineering approach</p>
          <h2 id="approach-title" className="display">Thoughtful decisions. <em>Reliable</em> solutions.</h2>
          <p className="flow" aria-hidden="true">Understand → Architect → Build → Improve</p>
        </div>
        <div className="steps" data-steps>
          <span className="steps-rail" aria-hidden="true"><i /></span>
          <ol>
          {steps.map((step, index) => <li className="step" key={step.title} style={{ "--tone": step.tone } as CSSProperties}>
            <span className="n">0{index + 1}</span><h3>{step.title}</h3><p>{step.text}</p>
          </li>)}
          </ol>
        </div>
      </div>
    </section>

    <section className="section career" id="career" aria-labelledby="career-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div><p className="eyebrow">Career</p><h2 id="career-title" className="display">Experience built through <em>real-world</em> challenges.</h2></div>
          <p>Enterprise systems across booking, payments, retail, POS, inventory, accounting, and HR. Open any role for the details.</p>
        </div>
        <div className="career-list" data-career>
          <span className="career-rail" aria-hidden="true"><i /></span>
          <ExperienceTimeline />
        </div>
      </div>
    </section>

    <section className="section about" id="about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <figure className="portrait" data-reveal>
          <Image src={portrait} alt="Mansoureh Esmaeili" fill sizes="(max-width: 547px) calc(100vw - 40px), (max-width: 1023px) 460px, 40vw" placeholder="blur" />
          <figcaption className="portrait-tag">Mansoureh Esmaeili · Senior Software Engineer</figcaption>
        </figure>
        <div className="about-copy">
          <p className="eyebrow">About</p>
          <h2 id="about-title" className="display">Curious by nature. <em>Engineer</em> by practice.</h2>
          <p className="lede">I’m Mansoureh Esmaeili, a Senior Software Engineer with 8+ years of experience building enterprise applications.</p>
          <p>I work across backend and frontend systems, connecting user experience with reliable application architecture. My focus is on understanding business requirements, designing maintainable solutions, and building software that can evolve with changing needs.</p>
          <p>I care about clear boundaries, tests that protect important behaviour, and code a team can continue to change. I collaborate with distributed teams through code reviews, architecture discussions, and mentoring.</p>
          <Link className="link-arrow" href="/about">More about how I work <ArrowUpRight aria-hidden="true" /></Link>
        </div>
      </div>
    </section>

    <section className="section services-home" id="services" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <div><p className="eyebrow">Services</p><h2 id="services-title" className="display">From business challenges to <em>digital solutions.</em></h2></div>
          <p>For founders, businesses, and product teams. Each engagement starts with understanding the problem and agreeing on a useful scope.</p>
        </div>
        <ul className="service-grid">{services.map((s, i) => <li className="service-card" key={s.id} data-reveal>
          <span className="n">0{i + 1}</span>
          <h3>{s.title}</h3>
          <p className="service-problem">{s.problem}</p>
          <p>{s.summary}</p>
          <p className="service-label">What you receive</p>
          <ul>{s.receive.map(r => <li key={r}>{r}</li>)}</ul>
          <p className="service-caps">{s.capabilities}</p>
          <Link className="link-arrow" href={`/contact?service=${s.id}`}>Discuss this service <ArrowUpRight aria-hidden="true" /><span className="sr-only">: {s.title}</span></Link>
        </li>)}</ul>
      </div>
    </section>

    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="wrap">
        <div className="contact-card" data-reveal>
          <span className="contact-glow" aria-hidden="true" data-glow />
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="display">Have an interesting problem to solve?</h2>
          <p className="lede">Let’s turn your next idea into something meaningful.</p>
          <div className="contact-actions">
            <a className="btn btn-coral" href={`mailto:${contact.email}?subject=Project%20inquiry`}>Start a project <ArrowUpRight aria-hidden="true" /></a>
            <a className="btn btn-white" href={`mailto:${contact.email}?subject=Engineering%20opportunity`}>Hiring? Let’s talk <ArrowUpRight aria-hidden="true" /></a>
            {hasCv && <a className="btn btn-mint" href={cvPath} download>Download CV <Download aria-hidden="true" /></a>}
          </div>
          <p className="contact-links">
            <a className="contact-mail" href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.linkedin} {...external}>LinkedIn <ArrowUpRight aria-hidden="true" /></a>
            <a href={contact.github} {...external}>GitHub <ArrowUpRight aria-hidden="true" /></a>
          </p>
        </div>
      </div>
    </section>
  </main>;
}
