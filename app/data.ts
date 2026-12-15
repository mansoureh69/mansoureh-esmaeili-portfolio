export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mansoureh-esmaeili-portfolio.vercel.app";

export const contact = {
  email: "mansoureh.esmaeili.dev@gmail.com",
  linkedin: "https://www.linkedin.com/in/mansoureh-esmaeili/",
  github: "https://github.com/mansoureh69",
};

// The Download CV button renders only when this approved PDF exists in /public.
export const cvPath = "/cv/Mansoureh-Esmaeili-CV.pdf";

export const positioning = {
  name: "Mansoureh Esmaeili",
  role: "Senior Software Engineer & AI Solutions Builder",
  shortRole: "Senior Software Engineer · AI Solutions",
  coreMessage: "I build digital products and intelligent business solutions.",
  heroHeadline: "I build digital products that solve real problems.",
  heroSummary:
    "Senior Software Engineer with 8+ years of experience in backend engineering, system design, and full-stack product development—paired with a growing specialization in AI-powered business workflows and automation.",
  availability: "Open to international remote roles & select client projects",
  balanceNote: "70% Software Engineering · 30% AI & Digital Solutions",
};

export const navLinks = [
  ["/", "Home"],
  ["/#work", "Work"],
  ["/#expertise", "Expertise"],
  ["/#career", "Career"],
  ["/about", "About"],
  ["/services", "Services"],
  ["/contact", "Contact"],
] as const;

export type Job = {
  company: string;
  role: string;
  employmentType: "Full-time" | "Part-time";
  status?: "Present";
  dates: string;
  location: string;
  detail: string;
  contributions: string[];
  tools: string;
};

/* Career timeline: latest CV is the single source of truth for dates. */
export const jobs: Job[] = [
  {
    company: "GenX",
    role: "Part-time Frontend Developer",
    employmentType: "Part-time",
    status: "Present",
    dates: "September 2026 – Present",
    location: "Germany · Remote",
    detail:
      "Delivering responsive React and Next.js websites from business requirements and design references for international client-facing initiatives.",
    contributions: [
      "Build reusable React and Next.js components, responsive layouts, and lead-capture workflows tailored to business goals.",
      "Collaborate remotely with stakeholders to translate positioning and design direction into maintainable frontend architecture.",
      "Implement Playwright end-to-end tests for navigation and form interactions while auditing responsiveness, performance, and technical SEO before release.",
    ],
    tools: "React / Next.js / TypeScript / Playwright / Technical SEO",
  },
  {
    company: "Bent Oak Systems",
    role: "Senior Software Engineer",
    employmentType: "Full-time",
    dates: "August 2024 – August 2026",
    location: "UK · Remote",
    detail:
      "Engineered connected booking, reservation, and payment workflows—spanning backend domain architecture, API gateway routing, database performance, and Angular interfaces.",
    contributions: [
      "Developed reservations, cancellations, payments, and resource-allocation services using C# and ASP.NET Core.",
      "Contributed to Clean Architecture and API gateway functionality connecting booking, payment, retail, and POS services.",
      "Implemented routing, token validation, authorization policies, and role-based access control across service boundaries.",
      "Optimized SQL Server stored procedures and indexes for operational reporting; partnered with distributed UK/international teammates on code reviews, architecture decisions, and mentoring.",
    ],
    tools: "C# / ASP.NET Core / Clean Architecture / Angular / TypeScript / SQL Server",
  },
  {
    company: "Total e Integrated",
    role: "Senior Software Engineer",
    employmentType: "Full-time",
    dates: "April 2022 – August 2024",
    location: "Canada · Remote",
    detail:
      "Built event scheduling and reservation functionality connecting staff availability, external calendar APIs, background confirmation workflows, and administrative tools.",
    contributions: [
      "Delivered event scheduling and booking workflows using C# and ASP.NET Core in a remote North American engineering team.",
      "Integrated external scheduling APIs and connected backend capabilities with product workflows.",
      "Implemented reliable background processing for scheduled confirmation emails and automated notifications.",
      "Added unit tests around core domain rules and external integrations, investigated production defects, and improved overall reliability.",
    ],
    tools: "C# / ASP.NET Core / External APIs / Background Processing / Unit Testing",
  },
  {
    company: "FuSoft",
    role: "Software Engineer",
    employmentType: "Full-time",
    dates: "March 2019 – April 2022",
    location: "Iran",
    detail:
      "Developed and refactored enterprise backend services across inventory, accounting, asset management, and operational reporting.",
    contributions: [
      "Applied Clean Architecture, Domain-Driven Design (DDD), CQRS, and established design patterns across multi-domain enterprise services.",
      "Implemented asynchronous messaging and notifications with NServiceBus, defining message contracts, handlers, retries, and error handling.",
      "Optimized NHibernate queries, HQL, and complex database joins for accounting and inventory reporting.",
      "Wrote automated unit and integration tests for core business rules and CQRS command/query handlers.",
    ],
    tools: "C# / .NET / DDD / CQRS / NServiceBus / NHibernate / Automated Testing",
  },
  {
    company: "Baridsoft",
    role: "Software Engineer",
    employmentType: "Full-time",
    dates: "November 2018 – March 2019",
    location: "Iran",
    detail:
      "Developed enterprise HR software features covering attendance tracking, leave management, and payroll processing.",
    contributions: [
      "Built business workflows for HR operations using C# and ASP.NET.",
      "Applied DDD and CQRS concepts to structure domain logic cleanly.",
      "Contributed unit tests and resolved application and data-layer defects.",
    ],
    tools: "C# / ASP.NET / DDD / CQRS / Unit Testing",
  },
];

export type Pathway = {
  id: "companies" | "businesses";
  eyebrow: string;
  title: string;
  summary: string;
  focus: string[];
  ctaLabel: string;
  ctaHref: string;
};

export const pathways: Pathway[] = [
  {
    id: "companies",
    eyebrow: "For Companies & Hiring Teams",
    title: "Senior backend & full-stack engineering capacity",
    summary:
      "Partner directly with an experienced engineer comfortable owning complex business logic, API boundaries, database performance, and cross-team delivery.",
    focus: [
      "Backend engineering in C#, .NET, and ASP.NET Core",
      "REST API design, integrations, and gateway architecture",
      "Clean Architecture, DDD, CQRS, and maintainable system design",
      "Full-stack delivery across React, Next.js, TypeScript, and Angular",
      "Pragmatic debugging, automated testing, and technical problem-solving",
    ],
    ctaLabel: "Discuss an engineering role",
    ctaHref: "/contact?audience=company",
  },
  {
    id: "businesses",
    eyebrow: "For Founders & Businesses",
    title: "Digital products & intelligent workflow automation",
    summary:
      "Work directly with a senior software engineer—not an agency handoff—to turn operational bottlenecks or product ideas into reliable software.",
    focus: [
      "Custom digital products and internal business applications",
      "Credible, conversion-ready websites built with React and Next.js",
      "AI-powered workflows and LLM integrations with human oversight",
      "Business process automation connecting existing tools and APIs",
    ],
    ctaLabel: "Discuss a business solution",
    ctaHref: "/contact?audience=business",
  },
];

export type Service = {
  id: string;
  title: string;
  audience: "For Companies & Product Teams" | "For Businesses & Founders" | "For Companies & Businesses";
  problem: string;
  summary: string;
  receive: string[];
  capabilities: string;
  who: string;
  ctaLabel: string;
};

export const services: Service[] = [
  {
    id: "backend-api",
    title: "Backend & API Engineering",
    audience: "For Companies & Product Teams",
    problem: "Your product needs a dependable API, cleaner domain boundaries, or faster database queries.",
    summary:
      "Production-grade ASP.NET Core APIs, modular architecture improvements, external integrations, and data-layer optimization.",
    receive: [
      "Well-structured REST APIs with explicit validation and contracts",
      "Architecture refactoring using Clean Architecture, DDD, and CQRS",
      "SQL Server and PostgreSQL query, indexing, and transaction optimization",
      "Third-party API integrations and automated test coverage",
    ],
    capabilities: "C# · .NET · ASP.NET Core · EF Core · Clean Architecture · DDD · CQRS · SQL Server · PostgreSQL",
    who: "Engineering teams adding senior backend capacity or stabilizing growing services.",
    ctaLabel: "Discuss backend engineering",
  },
  {
    id: "custom-software",
    title: "Custom Software & Digital Product Development",
    audience: "For Businesses & Founders",
    problem: "Spreadsheets and disconnected tools no longer support how your business actually operates.",
    summary:
      "Bespoke web applications and internal platforms designed around your real domain rules, from data model to deployment.",
    receive: [
      "Requirement discovery and clear technical architecture",
      "Custom business software tailored to your operational workflow",
      "Reliable backend services paired with a clean web interface",
      "Technical documentation and straightforward handover",
    ],
    capabilities: "System Design · C# · .NET · PostgreSQL · SQL Server · React · Next.js · Docker",
    who: "Founders and growing businesses building a new digital product or replacing brittle manual processes.",
    ctaLabel: "Scope a custom product",
  },
  {
    id: "full-stack",
    title: "Full-Stack Web Development",
    audience: "For Companies & Businesses",
    problem: "You want one senior engineer to take a web product or marketing site from requirements to launch.",
    summary:
      "Modern, accessible web applications and websites built with React, Next.js, TypeScript, or Angular—connected cleanly to the backend.",
    receive: [
      "Responsive web interfaces with reusable component architecture",
      "Frontend workflows wired to reliable REST APIs and authentication",
      "Technical SEO foundations: semantic HTML, metadata, sitemap, and performance",
      "End-to-end verification of critical user journeys",
    ],
    capabilities: "React · Next.js · TypeScript · Angular · JavaScript · Playwright · Technical SEO",
    who: "Startups, consultants, and product teams shipping user-facing web experiences.",
    ctaLabel: "Plan a web build",
  },
  {
    id: "ai-automation",
    title: "AI & Business Workflow Automation",
    audience: "For Businesses & Founders",
    problem: "Manual handoffs and repetitive knowledge work slow your team down where intelligent automation could help.",
    summary:
      "Practical AI-powered workflows and system integrations engineered with clear boundaries, reliability checks, and human oversight.",
    receive: [
      "Process review identifying high-value automation opportunities",
      "AI-powered workflows and LLM integrations tailored to your tools",
      "API-driven automation connecting forms, documents, and internal systems",
      "Guardrails, validation, and documentation so your team stays in control",
    ],
    capabilities: "AI Workflows · Business Process Automation · LLM Integrations · API Orchestration · .NET / TypeScript",
    who: "Businesses looking for pragmatic AI solutions grounded in solid software engineering rather than fragile hype.",
    ctaLabel: "Explore workflow automation",
  },
];

export type Tone = "mint" | "pink" | "blue";

export type ScreenshotAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  type: string;
  classification: "Independent project" | "Productized service" | "Professional experience";
  group: "independent" | "professional";
  tone: Tone;
  company: string;
  period?: string;
  summary: string;
  overview: string;
  problem?: string;
  objectives?: string[];
  role: string;
  roleDetail: string[];
  roleLabel?: string;
  decisions?: { title: string; text: string }[];
  implementation?: string[];
  challenges?: { challenge: string; solution: string }[];
  /** Productized service scope items (used where a project represents a structured service offering). */
  scopeItems?: string[];
  /** Explicit unimplemented backlog items for active software projects. */
  notYetImplemented?: string[];
  lessonsLearned?: string[];
  status: { label: string; text: string };
  stack: string[];
  diagram: string[];
  links?: { label: string; href: string }[];
  /** Real visuals: verified repo architecture diagram or authentic screenshot(s). */
  architecture?: { modules: string[]; checkout: string[] };
  screenshot?: ScreenshotAsset;
  gallery?: ScreenshotAsset[];
};

const confidential =
  "This account covers my documented responsibilities. Internal architecture, proprietary code, and commercial metrics are omitted to respect employer and client confidentiality.";

export const projects: Project[] = [
  {
    slug: "ecommerce-platform",
    title: "Ecommerce Platform",
    category: "Backend Engineering · Independent",
    type: "Independent project",
    classification: "Independent project",
    group: "independent",
    tone: "mint",
    company: "Public repository",
    summary:
      "A .NET 10 modular-monolith ecommerce backend: seven business modules in one API deployment, each owning its own PostgreSQL schema.",
    overview:
      "An independent backend engineering project built with .NET 10, ASP.NET Core, PostgreSQL, EF Core, MediatR, FluentValidation, ASP.NET Core Identity, and JWT authentication. Seven bounded modules—Identity, Catalog, Inventory, Pricing, Cart, Orders, and Payments—run inside a single deployable API while enforcing strict domain isolation.",
    problem:
      "An ecommerce backend must keep inventory reservations, price snapshots, order creation, and payment records consistent while remaining straightforward to evolve. The goal was strong domain boundaries without taking on premature distributed-service overhead.",
    objectives: [
      "Separate business capabilities into seven independent modules with enforced dependency boundaries.",
      "Keep checkout, stock reservation, and payment recording atomic and safe against retries.",
      "Verify module boundaries and transactional behavior automatically through unit, architecture, and integration tests.",
    ],
    role: "Author & Backend Architect",
    roleLabel: "My role",
    roleDetail: [
      "Designed the modular monolith architecture and authored Architecture Decision Records (ADRs).",
      "Implemented all seven Clean Architecture modules, domain invariants, CQRS handlers, and PostgreSQL schemas.",
      "Built the unit, architecture, and containerized PostgreSQL integration test suites with CI automation.",
    ],
    decisions: [
      {
        title: "Modular monolith over microservices",
        text: "Seven Domain / Application / Infrastructure module sets run in a single ASP.NET Core deployment with separate PostgreSQL schemas and migration histories. Avoiding premature service extraction eliminates distributed sagas while keeping extraction feasible later.",
      },
      {
        title: "Enforced module boundaries",
        text: "Modules communicate solely through application interfaces and DTOs—never another module's DbContext or domain entities. No foreign keys cross module schemas, and automated architecture tests enforce the dependency graph.",
      },
      {
        title: "Single serializable transaction per command",
        text: "Module contexts share a scoped database connection and enlist in one serializable PostgreSQL transaction. Checkout reserves stock, snapshots active prices, creates the order, and clears the cart atomically.",
      },
      {
        title: "Idempotent checkout design",
        text: "Checkout requires an idempotency key. Replaying an identical request returns the original order, while reusing a key with a modified payload returns 409 Conflict.",
      },
      {
        title: "Explicit Money value object",
        text: "A decimal Money type enforces supported currencies and minor-unit precision rules, rejecting unsupported currencies, negative values, and invalid scale at the domain boundary.",
      },
    ],
    implementation: [
      "Focused persistence ports per module rather than a generic repository abstraction.",
      "In-process domain events dispatched within the transaction; transactional outbox deferred until external side effects exist.",
      "ASP.NET Core Identity + JWT authentication with lockout protection, short token lifetimes, rate-limited auth endpoints, and token-derived resource ownership.",
      "Docker Compose setup with a dedicated migration step so ordinary API startup never mutates database schemas.",
      "Integration tests apply real migrations against a throwaway PostgreSQL instance to verify checkout replay, rollback, concurrent purchases, and payment/refund transitions in CI.",
    ],
    challenges: [
      {
        challenge: "Maintaining cross-module consistency without distributed transactions.",
        solution:
          "Shared scoped connection with serializable PostgreSQL transactions; serialization and concurrency conflicts surface cleanly as 409 Conflict responses for safe client retry.",
      },
      {
        challenge: "Modeling payment settlement and refunds honestly without a live gateway.",
        solution:
          "Implemented admin-authenticated manual settlement and full-refund recording with actor, reference, and timestamp audit trails—explicitly named as payment recording rather than live card charging.",
      },
    ],
    notYetImplemented: [
      "Tax calculation and shipping charges",
      "Promotional codes and discounts",
      "Partial refunds and external payment gateway adapters",
      "Account recovery flows and refresh tokens",
    ],
    lessonsLearned: [
      "Architecture tests catch accidental cross-module coupling far earlier and more reliably than code review checklists alone.",
      "Explicitly scoping what is deferred—like an outbox or payment gateway—keeps the core domain model sharp and honest.",
    ],
    status: {
      label: "Public repository · active development",
      text: "Implemented: all seven modules (Identity, Catalog, Inventory, Pricing, Cart, Orders, Payments), idempotent checkout, and automated unit/architecture/integration tests. Not yet implemented: taxes, shipping charges, discounts, partial refunds, external payment gateways, account recovery, and refresh tokens.",
    },
    stack: [".NET 10", "ASP.NET Core", "PostgreSQL", "EF Core", "Clean Architecture", "DDD", "CQRS", "MediatR", "Docker"],
    diagram: ["Modular monolith", "7 modules", "CQRS", "PostgreSQL"],
    architecture: {
      modules: ["Identity", "Catalog", "Inventory", "Pricing", "Cart", "Orders", "Payments"],
      checkout: ["Cart", "Inventory", "Pricing", "Orders"],
    },
    links: [{ label: "Source on GitHub", href: "https://github.com/mansoureh69/ecommerce-platform" }],
  },
  {
    slug: "coachmind",
    title: "CoachMind — Personal Brand & Digital Growth",
    category: "Productized Service · Digital Growth",
    type: "Productized service",
    classification: "Productized service",
    group: "independent",
    tone: "pink",
    company: "Service offering",
    summary:
      "A productized personal-brand and digital growth service helping coaches and consultants clarify their positioning, launch a credible web presence, and capture leads.",
    overview:
      "CoachMind is a productized service designed for independent coaches, consultants, and personal brands who need strategic clarity and a conversion-ready digital presence without coordinating multiple disconnected freelancers.",
    problem:
      "Many coaches and subject-matter experts rely on fragmented social profiles or generic templates that fail to articulate their value, differentiate their positioning, or convert visitors into qualified discovery calls.",
    objectives: [
      "Clarify each practitioner's niche, positioning, and core brand messaging before design begins.",
      "Deliver a cohesive visual identity and custom-built website focused on credibility and lead generation.",
      "Establish foundational SEO and a sustainable content and digital growth workflow.",
    ],
    role: "Brand Strategist & Web Product Builder",
    roleLabel: "My role",
    roleDetail: [
      "Lead personal brand discovery sessions, positioning definition, and messaging structure.",
      "Shape visual identity direction and design and build the conversion-focused website.",
      "Configure lead-generation touchpoints, baseline technical SEO, and practical digital growth workflows.",
    ],
    scopeItems: [
      "Personal brand discovery",
      "Brand positioning",
      "Brand strategy and messaging",
      "Visual identity",
      "Professional website design and development",
      "Lead-generation setup",
      "Basic SEO",
      "Content and digital growth strategy",
    ],
    decisions: [
      {
        title: "Productized service model, not a generic SaaS platform",
        text: "Focused on tailored positioning, messaging, and custom web delivery rather than forcing coaches into a rigid multi-tenant software template.",
      },
      {
        title: "Strategy before pixels",
        text: "Every engagement starts with positioning and audience messaging so the website layout and lead-capture flow reflect real client objections and offers.",
      },
    ],
    lessonsLearned: [
      "For personal brands, positioning clarity and clear service structure drive conversion more than complex platform features.",
      "Combining product engineering discipline with brand strategy eliminates the gap between design concepts and live web performance.",
    ],
    status: {
      label: "Active productized service",
      text: "Offered as a structured end-to-end service for coaches, consultants, and personal brands. Client case visuals and live project screenshots will be published as client permissions are finalized.",
    },
    stack: ["Brand Positioning", "Digital Strategy", "Next.js", "React", "TypeScript", "Lead Generation", "Technical SEO"],
    diagram: ["Discovery", "Positioning", "Web Build", "Lead Gen"],
  },
  {
    slug: "portfolio-experience",
    title: "Portfolio Experience",
    category: "Frontend Engineering & Positioning",
    type: "Independent project",
    classification: "Independent project",
    group: "independent",
    tone: "blue",
    company: "This website",
    summary:
      "A strategic, scroll-driven editorial portfolio built with Next.js 16, React 19, TypeScript, and a token-based Modern Coral design system.",
    overview:
      "This portfolio itself—re-architected to communicate Senior Software Engineering depth alongside AI & digital solutions capability, serving international hiring teams and freelance clients simultaneously.",
    problem:
      "Technical portfolios often swing between bare developer résumés with weak narrative or agency-style templates that obscure core engineering credibility.",
    objectives: [
      "Communicate Senior Software Engineer & AI Solutions Builder positioning within the first three seconds.",
      "Present independent engineering work, productized services, and confidential professional roles with transparent status labels.",
      "Stay fast, accessible, keyboard-navigable, and readable without JavaScript or motion.",
    ],
    role: "Product Designer, Content Strategist & Frontend Engineer",
    roleLabel: "My role",
    roleDetail: [
      "Defined information architecture, dual-audience pathways (Companies vs. Businesses), and case-study templates.",
      "Implemented the Modern Coral design tokens, Server Component architecture, and progressive GSAP/Framer Motion interactions.",
      "Authored automated content-integrity checks, structured JSON-LD data, and WCAG contrast verification.",
    ],
    decisions: [
      {
        title: "Server-first App Router architecture",
        text: "All content sections render on the server; client boundaries stay confined to interactive navigation, the expertise explorer, and progressive scroll scenes.",
      },
      {
        title: "Centralized typed content model",
        text: "Positioning, career dates, services, expertise, and case studies live in a single typed data module validated by automated Node tests.",
      },
      {
        title: "Accessible progressive motion",
        text: "GSAP ScrollTrigger powers desktop gallery pinning and timeline rails while respecting prefers-reduced-motion and keeping mobile scrolling completely native.",
      },
    ],
    implementation: [
      "Self-hosted Space Grotesk, Manrope, and JetBrains Mono fonts via next/font/local.",
      "Reusable visual components supporting verified architecture diagrams, responsive screenshots, and clearly labelled editorial compositions.",
      "Keyboard-accessible pinned gallery focus tracking, tablist arrow navigation, and native <details> timelines.",
      "Canonical URLs, dynamic Open Graph images, Person & CreativeWork JSON-LD, sitemap.xml, and robots.txt.",
    ],
    lessonsLearned: [
      "Automated content tests catch date mismatches, scope drift, and broken visual references before deployment.",
      "Editorial restraint—removing decorative clutter in favor of hierarchy and real engineering evidence—builds stronger trust with technical reviewers.",
    ],
    status: {
      label: "Live on Vercel",
      text: "Deployed on Vercel and continuously updated with new case studies and verified screenshots.",
    },
    stack: ["Next.js 16", "React 19", "TypeScript", "Native CSS", "GSAP", "Framer Motion", "Technical SEO"],
    diagram: ["Next.js 16", "TypeScript", "GSAP", "Editorial UI"],
    screenshot: {
      src: "/images/projects/portfolio-home.png",
      alt: "Screenshot of the portfolio homepage hero section",
      width: 1440,
      height: 900,
      caption: "Screenshot · live portfolio homepage",
    },
    links: [
      { label: "Live site", href: siteUrl },
      { label: "Source on GitHub", href: "https://github.com/mansoureh69/mansoureh-esmaeili-portfolio" },
    ],
  },
  {
    slug: "booking-platform",
    title: "Booking & Reservation Platform",
    category: "Backend & Full-Stack · Professional",
    type: "Professional experience",
    classification: "Professional experience",
    group: "professional",
    tone: "blue",
    company: "Bent Oak Systems",
    period: "August 2024 – August 2026",
    summary:
      "Connected booking, reservation, and payment services with an API gateway spanning retail and point-of-sale workflows.",
    overview:
      "An enterprise platform connecting real-time availability, reservations, cancellations, payments, retail, and point-of-sale (POS) operations.",
    problem:
      "Supporting interconnected booking, retail, and POS channels required consistent domain rules, secure cross-service access control, and responsive reporting queries under production load.",
    role: "Senior Software Engineer",
    roleLabel: "My contribution",
    roleDetail: [
      "Built and maintained reservation, cancellation, payment, and resource-allocation services in C# and ASP.NET Core.",
      "Contributed to Clean Architecture and API gateway functionality routing requests across booking, payment, retail, and POS services.",
      "Implemented token validation, authorization checks, and role-based access control across endpoints.",
      "Optimized SQL Server stored procedures and database indexes for reporting workflows, and delivered Angular/TypeScript frontend features.",
    ],
    challenges: [
      {
        challenge: "Coordinating access control and routing across multiple business services.",
        solution:
          "Standardized gateway routing, JWT/token validation, and role-based authorization rules across service boundaries.",
      },
      {
        challenge: "Improving database query responsiveness on reporting and availability workloads.",
        solution:
          "Profiled and tuned SQL Server stored procedures and indexing strategies alongside backend service changes.",
      },
    ],
    status: { label: "Professional role · confidential", text: confidential },
    stack: ["C#", "ASP.NET Core", "Clean Architecture", "API Gateway", "SQL Server", "Angular", "TypeScript"],
    diagram: ["Booking", "API Gateway", "Payments & POS"],
  },
  {
    slug: "genx-web-experiences",
    title: "Client Web Experiences & Lead-Capture Platforms",
    category: "Frontend Engineering · Professional",
    type: "Professional experience",
    classification: "Professional experience",
    group: "professional",
    tone: "mint",
    company: "GenX",
    period: "September 2026 – Present",
    summary:
      "Responsive React and Next.js websites built from business requirements, with reusable UI architecture, lead-capture forms, and Playwright verification.",
    overview:
      "Ongoing part-time frontend engineering work building production websites and conversion-focused web pages for remote international stakeholders.",
    problem:
      "Turning design references and evolving business requirements into fast, accessible websites without sacrificing maintainability or pre-release quality.",
    role: "Part-time Frontend Developer",
    roleLabel: "My contribution",
    roleDetail: [
      "Develop React and Next.js pages using reusable components, responsive grid systems, and accessible lead-capture forms.",
      "Write Playwright end-to-end tests covering critical navigation paths and form submissions.",
      "Audit Core Web Vitals responsiveness, semantic HTML, and SEO readiness ahead of production launches.",
    ],
    status: { label: "Current part-time role · confidential", text: confidential },
    stack: ["React", "Next.js", "TypeScript", "Playwright", "Responsive UI", "Technical SEO"],
    diagram: ["Next.js", "Lead Capture", "Playwright E2E"],
  },
  {
    slug: "scheduling-integrations",
    title: "Scheduling & External API Integrations",
    category: "Backend & Integrations · Professional",
    type: "Professional experience",
    classification: "Professional experience",
    group: "professional",
    tone: "pink",
    company: "Total e Integrated",
    period: "April 2022 – August 2024",
    summary:
      "Event scheduling workflows, external calendar API integrations, and reliable background confirmation processing.",
    overview:
      "Enterprise scheduling and booking capabilities synchronizing staff availability, calendars, third-party scheduling services, and customer notifications.",
    problem:
      "Keeping internal availability and external scheduling platforms aligned while ensuring confirmation communications remained reliable.",
    role: "Senior Software Engineer",
    roleLabel: "My contribution",
    roleDetail: [
      "Engineered event scheduling and reservation workflows in C# and ASP.NET Core.",
      "Integrated external scheduling APIs and connected backend behavior to user-facing booking flows.",
      "Implemented background processing for scheduled confirmation emails.",
      "Expanded unit test coverage around scheduling rules and external integration boundaries while resolving production defects.",
    ],
    status: { label: "Professional role · confidential", text: confidential },
    stack: ["C#", "ASP.NET Core", "External APIs", "Background Jobs", "Unit Testing"],
    diagram: ["Schedule", "External APIs", "Confirmations"],
  },
  {
    slug: "operations-systems",
    title: "Inventory, Accounting & Reporting Systems",
    category: "Enterprise Architecture · Professional",
    type: "Professional experience",
    classification: "Professional experience",
    group: "professional",
    tone: "blue",
    company: "FuSoft",
    period: "March 2019 – April 2022",
    summary:
      "Multi-domain enterprise services across inventory, accounting, asset management, and reporting powered by DDD, CQRS, and NServiceBus.",
    overview:
      "Core enterprise software modules managing inventory movements, financial accounting, fixed assets, and operational reporting.",
    problem:
      "Tightly coupled legacy business rules and heavy reporting queries made cross-domain changes risky and slowed down operational reports.",
    role: "Software Engineer",
    roleLabel: "My contribution",
    roleDetail: [
      "Refactored .NET services using Clean Architecture, Domain-Driven Design, and CQRS patterns.",
      "Designed asynchronous notification flows with NServiceBus, defining message contracts, handlers, retries, and error handling.",
      "Optimized NHibernate queries, HQL statements, and multi-table joins for reporting workloads.",
      "Built unit and integration test suites protecting core business logic and CQRS handlers.",
    ],
    status: { label: "Professional role · confidential", text: confidential },
    stack: [".NET", "Clean Architecture", "DDD", "CQRS", "NServiceBus", "NHibernate"],
    diagram: ["Operations", "NServiceBus", "Reporting"],
  },
];

export type ExpertiseItem = {
  id: string;
  title: string;
  tone: Tone;
  builds: string;
  production: string[];
  exploring: string[];
  applied: string;
};

export const expertise: ExpertiseItem[] = [
  {
    id: "backend",
    title: "Backend Engineering",
    tone: "mint",
    builds:
      "Dependable APIs, domain workflows, background processing, and data models built to handle real business complexity.",
    production: ["C#", ".NET", "ASP.NET Core", "REST APIs", "Entity Framework Core", "SQL Server"],
    exploring: ["PostgreSQL", ".NET 10"],
    applied:
      "Booking, reservation, payment, and gateway services at Bent Oak Systems; scheduling APIs at Total e Integrated; PostgreSQL & .NET 10 in my independent Ecommerce Platform.",
  },
  {
    id: "architecture",
    title: "Architecture & System Design",
    tone: "pink",
    builds:
      "Explicit module boundaries, maintainable domain models, and pragmatic trade-offs that keep systems evolvable over time.",
    production: ["Clean Architecture", "Domain-Driven Design", "CQRS", "SOLID"],
    exploring: ["Modular Monoliths", "Distributed Systems concepts"],
    applied:
      "Clean Architecture, DDD, CQRS, and NServiceBus messaging across enterprise domains at FuSoft and Bent Oak Systems; seven-module Modular Monolith design in Ecommerce Platform.",
  },
  {
    id: "frontend",
    title: "Frontend Engineering",
    tone: "blue",
    builds:
      "Responsive, accessible product interfaces and websites connected cleanly to backend services and real user flows.",
    production: ["React", "Next.js", "TypeScript", "Angular", "JavaScript"],
    exploring: ["Playwright E2E", "GSAP ScrollTrigger"],
    applied:
      "Enterprise Angular/TypeScript workflows at Bent Oak Systems; React and Next.js client websites at GenX and in this portfolio.",
  },
  {
    id: "cloud-devops",
    title: "Cloud & DevOps",
    tone: "mint",
    builds:
      "Reproducible environments, automated verification pipelines, and dependable deployment practices supporting delivery.",
    production: ["Azure", "CI/CD"],
    exploring: ["Docker", "GitHub Actions"],
    applied:
      "Azure and CI/CD delivery workflows in commercial teams; Docker Compose, schema migration separation, and GitHub Actions integration test pipelines in Ecommerce Platform.",
  },
  {
    id: "ai-automation",
    title: "AI & Automation",
    tone: "pink",
    builds:
      "Practical AI-powered business workflows and automation solutions built on solid software engineering foundations.",
    production: ["AI-assisted development"],
    exploring: ["AI-powered workflows", "Business process automation", "LLM integrations", "MCP & RAG concepts"],
    applied:
      "Daily AI-assisted engineering, debugging, and documentation with strict code review; actively building expertise in LLM integrations, workflow automation, MCP, and RAG.",
  },
];

export const learningNote =
  "I keep production experience strictly separate from active exploration: AI-powered workflows, LLM integrations, MCP, RAG, and Distributed Systems concepts are areas of focused building and study—never overstated as years of legacy enterprise production.";

export const approachSteps = [
  {
    title: "Understand",
    tone: "var(--mint)",
    text: "Clarify business rules, constraints, failure modes, and user needs before committing to an architecture or tool.",
  },
  {
    title: "Architect",
    tone: "var(--pink)",
    text: "Design clear domain boundaries, data contracts, and pragmatic trade-offs—documented so teams can reason about them later.",
  },
  {
    title: "Build",
    tone: "var(--blue)",
    text: "Deliver reliable APIs, persistence layers, integrations, and responsive interfaces backed by meaningful automated tests.",
  },
  {
    title: "Improve",
    tone: "var(--coral)",
    text: "Profile queries, refine edge cases, tighten feedback loops, and evolve the system cleanly as requirements grow.",
  },
];

export const aboutContent = {
  eyebrow: "About",
  headline: "Curious by nature. Engineer by practice.",
  lede: "I’m Mansoureh Esmaeili, a Senior Software Engineer & AI Solutions Builder with 8+ years of experience turning complex business requirements into dependable software.",
  paragraphs: [
    "My foundation is backend engineering and system design—building APIs, domain models, and data-intensive workflows across booking, payments, retail, POS, scheduling, inventory, accounting, and HR domains.",
    "I think like a product builder as well as an engineer: whether designing a seven-module .NET backend, refining a React/Next.js interface, or mapping an AI-assisted business workflow, I focus on clarity, maintainability, and solving the right problem.",
    "Across remote teams in the UK, Canada, Germany, and Iran, I've contributed through code reviews, architecture discussions, mentoring, and hands-on delivery—and I continue to expand my work where software engineering meets practical AI automation.",
  ],
};
