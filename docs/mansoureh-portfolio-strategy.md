# Mansoureh Esmaeili — portfolio strategy and design proposal

**Status:** Proposal for review before implementation. **Evidence:** `D:\cv\Mansoureh_Esmaeili_Full_Stack_Resume.md` and the supplied portfolio brief. Project repositories, a portrait, and deployment details were not supplied. Statements about the named independent projects therefore remain placeholders.

## 1. Positioning and audience

**Positioning:** Senior Software Engineer with 8+ years of experience across enterprise booking, payments, retail, inventory, accounting, and HR software. Her strongest distinction is ownership across application boundaries: backend APIs and architecture, data and query behavior, and frontend workflows when the product calls for them.

**Primary audience:** International engineering managers and technical hiring managers evaluating depth and ownership; recruiters scanning title, seniority, stack, location, and contact details; founders looking for someone who can maintain business-critical applications. The primary action is a relevant interview or opportunity inquiry. Secondary actions are case-study reading, resume download, and professional connection.

**Evidence hierarchy:** Commercial experience leads. Independent projects demonstrate decisions with repository evidence. Learning topics are explicitly described as current study. No independent work is implied to be production client work.

**Three-second message:** Mansoureh Esmaeili. Senior Software Engineer. She designs dependable backend and full-stack workflows for complex business applications, with experience spanning API boundaries, data, integrations, and delivery.

## 2. Creative directions

| Direction | Visual language | Strength | Risk |
| --- | --- | --- | --- |
| **A. Editorial Engineering** | Warm ivory, graphite, copper-orange accent; large typography; fine rules; architectural diagrams | Distinctive yet credible to recruiters and engineering leaders | Requires disciplined copy and real project evidence |
| B. Systems Atlas | Dark canvas, precise grid, annotated flow diagrams and restrained color | Makes architecture the visual centerpiece | Can feel overly abstract without documented systems |
| C. The Engineering Dossier | Light document aesthetic, strong numbering, marginal notes and case-file layouts | Very scannable; supports detailed experience | Could feel too austere for a personal brand |

**Recommendation:** A, with diagram and annotation ideas borrowed from B. It supports fast scanning and deeper technical reading without suggesting a developer-tool product. Reading this as: an engineer portfolio for international technical hiring teams, with an editorial and evidence-led language. Design variance 6/10, motion 3/10, density 4/10.

## 3. Hero concepts

| Concept | Headline | Supporting copy | Actions |
| --- | --- | --- | --- |
| **Recommended: Systems that hold up** | **I design software around the decisions that matter.** | I’m Mansoureh Esmaeili, a senior software engineer with 8+ years building and maintaining business applications across booking, payments, retail, and operations. I work across .NET backends, data, and frontend workflows. | View my work · Get in touch |
| Application boundaries | **From business rules to reliable application boundaries.** | I build APIs and workflows that keep complex product behavior understandable across services, databases, and interfaces. | Explore experience · Contact me |
| Pragmatic architecture | **Architecture for the work software has to do.** | C#/.NET engineering, data-intensive workflows, and full-stack delivery grounded in maintainability and testability. | See case studies · Download résumé |

The recommended headline speaks to architectural judgment while the supporting copy supplies the concrete role, seniority, domains, and stack immediately. A compact line beneath the CTAs reads: `C# / .NET · APIs · Data & integrations · Angular / TypeScript`.

## 4. Sitemap and page architecture

1. `/` — full portfolio: hero, overview, capabilities, selected work, engineering approach, experience, current learning, contact.
2. `/work/[slug]` — individual evidence-based case studies. Launch only pages with enough verified material; otherwise show a concise “case study in preparation” entry on the home page.
3. `/notes` and `/notes/[slug]` — optional technical writing, added only when real articles exist. Until then, the home page can offer topics without dead links.
4. `/resume.pdf` — current approved résumé.
5. `/robots.txt` and `/sitemap.xml` — search discovery.

Navigation: Work, Expertise, Experience, About, Contact. Persistent name mark and a compact “Get in touch” action. Mobile menu keeps the same order.

## 5. Section wireframe and website copy

**Hero.** Two-column desktop composition: large name and headline on the left, portrait or typographic/diagrammatic illustration on the right. On mobile, message and CTAs precede imagery. Eyebrow: `Mansoureh Esmaeili / Senior Software Engineer`. Use the recommended hero copy above. Portrait: **[CONTENT NEEDED: approved professional image]**. Until supplied, use a custom abstract system map with no implied product screenshot.

**Overview.** Heading: `Engineering across the boundaries that shape a product.` Copy: `Over 8+ years, I’ve worked on booking and reservations, payments, retail and POS, inventory, accounting, and HR applications. My work connects business rules to API design, database behavior, integration points, and the interfaces people use every day. I look for clear responsibilities, reliable contracts, and changes a team can maintain after release.` Side notes: `Business workflows`, `Backend architecture`, `Full-stack delivery`.

**Capabilities.** Heading: `Where I contribute.` Five editorial rows, each with a short outcome-oriented description and an evidence-aligned stack: (1) Backend and APIs — C#, .NET, ASP.NET Core, REST, CQRS, MediatR; (2) Data and persistence — SQL Server, PostgreSQL, Entity Framework Core, NHibernate, query and stored-procedure optimization; (3) Systems and integration — API gateways, external APIs, NServiceBus, RabbitMQ, asynchronous messaging; (4) Product interfaces — Angular, TypeScript, RxJS, NgRx; (5) Quality and delivery — xUnit, unit/integration tests, code review, Docker, CI/CD, Azure DevOps. React and Next.js may appear only in a clearly labeled `Currently exploring / independent work` line if confirmed by examples.

**Selected work.** Heading: `The decisions behind the software.` Lead with three verified professional case narratives using resume evidence, without implying public source access: `Booking and reservation platform / Bent Oak Systems`, `Scheduling and integrations / Total e Integrated`, `Inventory and reporting systems / FuSoft`. Each preview states the context, a concrete engineering decision, and a link to a full case study only when enough detail and publication permission are confirmed. Sweet Flower Shop and CoachMind are candidates for an `Independent work` segment, marked **[CONTENT NEEDED: repository, implemented features, status, screenshots, tests, and deployment]**. Do not describe planned features as built.

**Engineering approach.** Heading: `Practical structure, visible trade-offs.` Three evidence-based notes: `Separate business rules from infrastructure` — applied Clean Architecture and DDD to .NET services at FuSoft and a reservation platform at Bent Oak Systems; `Design for change across services` — used message contracts, handlers, retries, and error handling with NServiceBus at FuSoft; `Treat data performance as product behavior` — improved SQL Server reporting through stored procedures and indexing at Bent Oak Systems, and HQL joins for inventory and accounting reports at FuSoft. Avoid causal claims beyond those in the resume.

**Technical deep dives.** Heading: `A closer look at engineering choices.` Proposed topics: `Transaction boundaries in reservations`, `Reliable cross-service notifications`, `Query design for operational reporting`. Each needs **[CONTENT NEEDED: approved technical write-up or code example]** before becoming a link. Until then, show one short excerpt from a verified case study, or omit this section at launch.

**Experience.** Heading: `Experience in systems people rely on.` Timeline copy:

- **Bent Oak Systems — Senior Software Engineer · Aug 2024–Sep 2026 · United Kingdom, remote.** Built booking and reservation services in C# and ASP.NET Core; designed an API gateway for booking, payment, retail, and POS services; improved SQL Server reporting through stored-procedure and indexing work; contributed Angular/TypeScript features, code review, and mentoring.
- **Total e Integrated — Senior Software Engineer · Apr 2023–Aug 2024 · Canada, remote.** Delivered scheduling and booking workflows, integrated external scheduling APIs, implemented scheduled confirmation emails, and added unit tests around core rules and external dependencies.
- **FuSoft — Software Engineer · Mar 2018–Apr 2023 · Iran.** Refactored .NET services across inventory, accounting, assets, and reporting; designed NServiceBus notifications; improved HQL queries and joins; wrote unit and integration tests for CQRS handlers.
- **Baridsoft — Software Engineer · Oct 2016–Mar 2018 · Iran.** Developed attendance, leave, and payroll features in C# and ASP.NET, supported releases with unit tests, and resolved business-logic and data-backed defects.

The résumé also states approximately 89% coverage for FuSoft tests. Use this figure only with confirmation of measurement scope; omit it from the first public draft.

**Learning.** Heading: `Still refining the practice.` Copy: `I continue to study system design, distributed systems, cloud infrastructure, and how AI-assisted tools can improve engineering work while keeping review and validation with the engineer.` AWS and specific new tools should be named here only when confirmed as current study, not production expertise.

**Contact.** Heading: `Have a backend or full-stack challenge worth discussing?` Copy: `I’m interested in opportunities where thoughtful architecture, dependable workflows, and hands-on delivery matter. Share the role, product context, and what the team needs to solve.` Primary: `Get in touch` → `mailto:mansoureh.esmaeili.dev@gmail.com`; secondary: `Download résumé` after approved PDF is provided. Links: LinkedIn `https://www.linkedin.com/in/mansoureh-esmaeili/`, GitHub `https://github.com/mansoureh69`. Location, time zone, remote preference, and relocation: **[CONTENT NEEDED]**.

## 6. Case-study content model

Every case study uses: classification (`Professional experience`, `Independent project`, or `Experiment`); role and dates; context and constraints; specific problem; responsibilities; system boundary diagram; key decisions and alternatives; implementation details; data consistency and failure handling; tests and delivery; measurable or observable result with source; reflection; artifact links. Confidential work can use an anonymized diagram and carefully approved narrative. An empty field is omitted or marked `Content needed` in the editorial source, never invented in the public UI.

## 7. Visual system

**Color tokens:** graphite `#171A1C`, charcoal `#202528`, ivory `#F7F5F0`, paper white `#FFFFFF`, steel text `#566168` on light, muted steel `#AAB3B7` on dark, accent burnt orange `#B8522F` on light and `#E48B68` on dark, rules `#DADDD9` on light and `#394145` on dark. Verify text/background pairs in the finished UI; orange is used for accents and focused actions, not small body text.

**Typography:** Manrope for display and headings, Inter or General Sans for body, a restrained monospace for labels and diagram annotations. Self-host fonts or use `next/font`. Display 64–88 px desktop / 42–54 px mobile; H2 40–56 / 30–38; body 17–18 / 16–17; labels 12–13. Comfortable line heights and 65–75 character text measure.

**Spacing and layout:** 4 px base scale, 8/12/16/24/32/48/64/96 px steps. Max content width 1280 px; readable copy column ~720 px. Desktop 12-column grid, tablet 8, mobile 4; section padding 96–144 px desktop and 64–88 px mobile. Use asymmetric placement without sacrificing reading order.

**Components:** text-first navigation, two CTA styles, numbered section labels, capability rows, case-study spread with real visual or diagram, timeline entries, source/evidence labels, contact panel. Hover changes are modest; focus rings are visible; active navigation is communicated by more than color. Targets are at least 44×44 px.

**Motion:** short opacity/translate entrances only where they aid hierarchy; no content hidden until animation. Diagram annotations may reveal on click or keyboard focus. Respect `prefers-reduced-motion`; no scroll hijacking or large parallax.

## 8. Desktop and mobile guidance

Desktop hero uses a 7/5 text-to-visual split and puts selected work within the first two scrolls. Project layouts alternate image/diagram and narrative, but the reading sequence stays consistent. Mobile places title, value statement, CTAs, and one proof line before visual content; case studies become one-column narratives with no hover-only information. Sticky navigation must not cover anchor targets. Test 320, 375, 768, 1024, and wide desktop widths, plus keyboard and reduced-motion behavior.

## 9. Required assets and missing evidence

1. Approved portrait or explicit decision to use an abstract illustration.
2. Current résumé PDF and confirmation that the local markdown résumé is authoritative for public dates and claims.
3. Sweet Flower Shop and CoachMind repositories, READMEs, screenshots, test status, implemented feature list, and deploy links. Clarify each project's classification and current state.
4. Permission and detail for public professional case studies: what can be named, diagrammed, and quantified.
5. Approved email/LinkedIn/GitHub visibility, location, time zone, remote/relocation status, and preferred contact wording.
6. Canonical domain, hosting target, and any analytics/privacy requirements.
7. Published technical articles, if the deep-dive section should launch with links.

## 10. Technical architecture and implementation sequence

Create an isolated Next.js App Router application in its own directory, separate from the existing Sara Hegy site and assets. Use React, TypeScript, Tailwind, server components for static sections, and client components only for navigation or interactive diagrams. Centralize content in typed data modules (`profile`, `experience`, `projects`, `capabilities`); keep presentation components small and semantic. Use `next/image` for approved imagery and `next/font` for fonts. Avoid a backend and contact form until there is a real need; email links provide the primary conversion path.

Build order: (1) confirm evidence and copy; (2) implement design tokens and responsive shell; (3) build home sections and case-study template; (4) add actual assets and approved case studies; (5) metadata, Open Graph, JSON-LD Person, sitemap, robots, and canonical URL once known; (6) validate mobile, keyboard, screen-reader structure, contrast, reduced motion, links, images, and performance; (7) deploy only after approval. Use no invented project imagery or metrics.

## 11. Review criteria

An engineering manager should find specific decisions, constraints, and consequences; a recruiter should find role, years, domains, stack, experience, résumé, and contact in under 30 seconds; a designer should find a coherent identity, deliberate hierarchy, and excellent mobile behavior. The launch gate is evidence integrity: every published case-study detail and claim must be traceable to the résumé or approved project material.
