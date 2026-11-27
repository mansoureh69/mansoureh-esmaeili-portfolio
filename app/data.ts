export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://mansoureh-esmaeili-portfolio.vercel.app";
export const contact = { email: "mansoureh.esmaeili.dev@gmail.com", linkedin: "https://www.linkedin.com/in/mansoureh-esmaeili/", github: "https://github.com/mansoureh69" };
// The Download CV button renders only when this file exists in /public.
export const cvPath = "/cv/Mansoureh-Esmaeili-CV.pdf";

export const navLinks = [["/", "Home"], ["/#work", "Work"], ["/#expertise", "Expertise"], ["/#career", "Career"], ["/about", "About"], ["/services", "Services"], ["/contact", "Contact"]] as const;

/* Career: dates and titles as previously published. Conflicts with other CV versions are listed in docs/portfolio-audit.md. */
export const jobs = [
  { company: "GenX Leadership Academy", role: "Frontend Developer (Part-time)", dates: "Sep 2026 - Present", location: "Germany / Remote", detail: "Building React and Next.js websites from business requirements and design references.", contributions: ["Develop React and Next.js websites with reusable components, responsive layouts, and lead-capture forms.", "Implement Playwright end-to-end tests for navigation and form interactions; review responsiveness, performance, and SEO before release."], tools: "React / Next.js / TypeScript / Playwright" },
  { company: "Bent Oak Systems", role: "Senior Software Engineer", dates: "Aug 2024 - Sep 2026", location: "UK / Remote", detail: "Built connected booking and reservation workflows, from availability and payments to backend architecture and Angular functionality.", contributions: ["Developed reservations, cancellations, payments, and resource allocation using C# and ASP.NET Core.", "Contributed to Clean Architecture and API gateway functionality spanning booking, payment, retail, and POS services.", "Worked on routing, token validation, authorization, and role-based access control.", "Optimized SQL Server stored procedures and indexes; contributed to reviews, architecture discussions, and mentoring."], tools: "C# / ASP.NET Core / Angular / TypeScript / SQL Server" },
  { company: "Total e Integrated", role: "Senior Software Engineer", dates: "Apr 2023 - Aug 2024", location: "Canada / Remote", detail: "Developed scheduling and booking functionality connecting staff availability, calendars, external services, and administration.", contributions: ["Built event scheduling and reservation workflows using C# and ASP.NET Core.", "Integrated external scheduling APIs and frontend workflows.", "Implemented background processing for confirmation emails.", "Added unit tests, investigated defects, and improved application behavior."], tools: "C# / ASP.NET Core / External APIs / Unit testing" },
  { company: "FuSoft", role: "Software Engineer", dates: "Mar 2018 - Apr 2023", location: "Iran", detail: "Developed enterprise services for inventory, accounting, asset management, and reporting.", contributions: ["Applied Clean Architecture, DDD, CQRS, and design patterns to enterprise services.", "Implemented asynchronous notifications with NServiceBus, message contracts, handlers, retries, and error handling.", "Optimized NHibernate queries, HQL, and database joins.", "Developed automated tests for core business behavior and CQRS handlers."], tools: ".NET / NHibernate / NServiceBus / CQRS / Automated testing" },
  { company: "Baridsoft", role: "Software Engineer", dates: "Oct 2016 - Mar 2018", location: "Iran", detail: "Developed HR application features covering attendance, leave management, and payroll.", contributions: ["Built enterprise HR workflows using C# and ASP.NET.", "Applied DDD and CQRS concepts to business logic.", "Contributed unit tests and resolved application defects."], tools: "C# / ASP.NET / DDD / CQRS / Unit testing" },
];

export const services = [
  { id: "custom-software", title: "Custom Software Development", problem: "Spreadsheets and off-the-shelf tools no longer fit how your business works.", summary: "Business applications, backend systems, APIs, and integrations shaped around your actual workflow.", receive: ["A web application built around your process", "Backend services, APIs, and integrations", "Documentation and a clear handover"], capabilities: "C# · ASP.NET Core · PostgreSQL / SQL Server · React or Angular", who: "Founders and businesses with an operational challenge or product idea." },
  { id: "website", title: "Website Development", problem: "You need a fast, credible website or landing page that represents your business well.", summary: "Modern, responsive websites and landing pages built with React and Next.js.", receive: ["A responsive website or landing page", "Reusable components and a clear content structure", "SEO foundations: metadata, sitemap, semantic HTML"], capabilities: "React · Next.js · TypeScript · Responsive UI", who: "Small businesses, consultants, and teams launching a product or service." },
  { id: "backend-api", title: "Backend & API Engineering", problem: "Your product needs a dependable API, a cleaner architecture, or faster database queries.", summary: "ASP.NET Core APIs, architecture, integrations, and database solutions.", receive: ["REST APIs with clear contracts", "Architecture and code review", "Database design and query optimisation", "Third-party integrations"], capabilities: "ASP.NET Core · EF Core · Clean Architecture · DDD · CQRS · PostgreSQL · SQL Server", who: "Product teams adding backend capacity or improving existing services." },
  { id: "full-stack", title: "Full-Stack Product Development", problem: "You want one engineer who can take a feature from requirement to working product.", summary: "End-to-end implementation of web applications, from data model to interface.", receive: ["End-to-end feature delivery", "Admin interfaces and business workflows", "Frontend connected to reliable backend services"], capabilities: "C# · .NET · PostgreSQL · React · Next.js · Angular", who: "Startups and teams building complete web products or internal tools." },
];

export type Tone = "mint" | "pink" | "blue";
export type Project = {
  slug: string; title: string; category: string; type: string; group: "independent" | "professional"; tone: Tone;
  company: string; summary: string; overview: string; problem?: string; objectives?: string[];
  role: string; roleDetail: string[]; roleLabel?: string; approach?: string[];
  decisions?: { title: string; text: string }[]; implementation?: string[];
  challenges?: { challenge: string; solution: string }[];
  /** Product vision items that are NOT yet built. Rendered under a "Planned" label. */
  planned?: string[];
  status: { label: string; text: string };
  stack: string[]; diagram: string[]; links?: { label: string; href: string }[];
  /** Real visuals. Without one, the project shows a labelled illustration. */
  architecture?: { modules: string[]; checkout: string[] };
  screenshot?: { src: string; alt: string; width: number; height: number };
};

const confidential = "This account covers my documented responsibilities. Internal architecture, commercial outcomes, and code are not published without supporting material and permission.";

export const projects: Project[] = [
  {
    slug: "ecommerce-platform", title: "Ecommerce Platform", category: "Backend Engineering", type: "Independent project", group: "independent", tone: "mint", company: "Public repository",
    summary: "A modular ecommerce backend: seven business modules in one .NET 10 deployment, each owning its own PostgreSQL schema.",
    overview: "A .NET 10 modular-monolith backend with PostgreSQL, EF Core, MediatR, FluentValidation, ASP.NET Core Identity, and JWT. Seven modules (Identity, Catalog, Inventory, Pricing, Cart, Orders, and Payments) run as a single API deployment.",
    problem: "An ecommerce backend must keep stock, prices, orders, and payments consistent while remaining easy to change. The aim was clear domain boundaries without taking on the operational cost of distributed services.",
    objectives: ["Separate business capabilities into modules with enforced boundaries.", "Keep checkout and payment recording atomic and safe to retry.", "Make behaviour verifiable with unit, architecture, and integration tests."],
    role: "Independent project", roleLabel: "My role", roleDetail: ["Architecture, backend implementation, automated tests, and technical documentation, including architecture decision records."],
    decisions: [
      { title: "Modular monolith, not microservices", text: "Seven Domain / Application / Infrastructure sets with separate schemas and migration histories, deployed as one API. Extracting services would require new integration contracts and consistency policies, so it was deliberately avoided." },
      { title: "Enforced domain boundaries", text: "Modules communicate through application interfaces and DTOs, never another module’s DbContext or entities. No foreign keys cross module schemas, and architecture tests enforce the dependency graph." },
      { title: "One transaction per command", text: "All module contexts enlist in a single serializable PostgreSQL transaction. Checkout reserves stock, snapshots prices, stores the order, and clears the cart together, without a distributed saga." },
      { title: "Idempotent checkout", text: "Checkout takes an idempotency key. Retrying the same request returns the same order; a changed payload returns 409." },
      { title: "Explicit money policy", text: "A decimal Money type with a supported-currency and minor-unit policy. Unsupported currencies, negative amounts, and excess precision are rejected." },
    ],
    implementation: ["Focused persistence ports per module instead of a generic repository.", "Domain events dispatched inside the transaction; a transactional outbox is deferred until a real external side effect exists.", "JWT authentication with lockout, short token expiry, and rate-limited auth endpoints; ownership is derived from the token subject.", "Docker Compose with a separate migration step; ordinary API startup never changes the schema.", "Unit, architecture, and integration tests. Integration tests apply real migrations to a throwaway PostgreSQL database and cover checkout replay, rollback, competing purchases, and payment/refund transitions. CI runs them with a container build."],
    challenges: [
      { challenge: "Consistency across modules without distributed transactions.", solution: "A shared scoped connection and serializable transaction. Serialization and concurrency conflicts return 409 so the caller can reload and retry." },
      { challenge: "Recording payments without a payment provider.", solution: "Admin-only manual settlement and full-refund records with actor, reference, and timestamp audit, explicitly named as recording rather than charging." },
    ],
    status: { label: "Public repository · in development", text: "All seven modules are implemented. Not yet implemented: taxes, shipping charges, discounts, partial refunds, payment gateways, account recovery, and refresh tokens." },
    stack: [".NET 10", "ASP.NET Core", "PostgreSQL", "EF Core", "Clean Architecture", "DDD", "CQRS", "Docker"], diagram: ["Modular monolith", "7 modules", "CQRS", "PostgreSQL"],
    // From the repository README and ADR 0001: checkout reserves stock, snapshots prices, stores the order, and clears the cart in one transaction.
    architecture: { modules: ["Identity", "Catalog", "Inventory", "Pricing", "Cart", "Orders", "Payments"], checkout: ["Cart", "Inventory", "Pricing", "Orders"] },
    links: [{ label: "Source on GitHub", href: "https://github.com/mansoureh69/ecommerce-platform" }],
  },
  {
    slug: "coachmind", title: "CoachMind", category: "SaaS Product Development", type: "Product initiative", group: "independent", tone: "pink", company: "Independent initiative",
    summary: "An independent white-label SaaS initiative for coaches and consultants.",
    overview: "CoachMind is a white-label SaaS product initiative for coaches and consultants: one platform that each practitioner can present under their own brand.",
    problem: "Coaches and consultants often stitch together separate tools for their website, bookings, payments, and content. CoachMind explores bringing these together in one branded product.",
    role: "Independent initiative", roleLabel: "My role", roleDetail: ["Product direction and engineering."],
    planned: ["Custom branded websites", "Booking", "Payments", "Courses", "Articles", "Client management"],
    status: { label: "Product initiative", text: "The capabilities listed are the product vision, not completed features. Implemented scope will be documented here as it ships." },
    stack: ["Next.js", "React", "ASP.NET Core", "PostgreSQL"], diagram: ["White-label", "SaaS", "Planned"],
  },
  {
    slug: "portfolio-experience", title: "Portfolio Experience", category: "Frontend Engineering", type: "Independent project", group: "independent", tone: "blue", company: "This website",
    summary: "This portfolio: a responsive, scroll-driven editorial site built with React, Next.js, and TypeScript.",
    overview: "The site you are reading, designed and built as an editorial experience that stays readable and usable without motion.",
    objectives: ["Communicate professional level and core expertise within seconds.", "Present real work with honest status and sources.", "Stay accessible, responsive, and fast on every device."],
    role: "Independent project", roleLabel: "My role", roleDetail: ["Design, content structure, and frontend implementation."],
    decisions: [
      { title: "Server-first rendering", text: "Content sections are server components; only navigation, the mobile menu, and scroll scenes run on the client." },
      { title: "Design tokens in CSS", text: "Colour, type, and spacing tokens live in one stylesheet, with contrast ratios documented next to them." },
      { title: "Motion as progressive enhancement", text: "GSAP ScrollTrigger adds the hero transition, word reveals, a pinned project gallery, and timeline progress on desktop. Without JavaScript or with reduced motion, everything is static and complete." },
    ],
    implementation: ["Reusable components for project visuals, timelines, and page heroes.", "Pinned horizontal gallery on desktop; a natural vertical list on tablet and mobile.", "Keyboard focus inside the pinned gallery scrolls the focused project into view.", "Self-hosted fonts, optimised images, canonical URLs, structured data, sitemap, and robots rules."],
    status: { label: "Live", text: "Deployed on Vercel and updated as new work is documented." },
    stack: ["React", "Next.js", "TypeScript", "GSAP", "CSS"], diagram: ["Next.js", "React", "TypeScript"],
    screenshot: { src: "/images/projects/portfolio-home.png", alt: "Screenshot of this portfolio's home page hero at 1440 pixels wide", width: 1440, height: 900 },
    links: [{ label: "Live site", href: siteUrl }],
  },
  {
    slug: "booking-platform", title: "Booking & reservation platform", category: "Professional experience", type: "Professional experience", group: "professional", tone: "blue", company: "Bent Oak Systems",
    summary: "Booking services and an API gateway connecting payment, retail, and POS workflows.",
    overview: "A platform with connected booking, payment, retail, and point-of-sale services.",
    role: "Senior Software Engineer", roleLabel: "My contribution", roleDetail: ["Built booking and reservation services in C# and ASP.NET Core.", "Designed an API gateway for booking, payment, retail, and POS services.", "Improved SQL Server reporting through stored procedures and indexing; contributed Angular/TypeScript features."],
    status: { label: "Professional role", text: confidential },
    stack: ["C#", "ASP.NET Core", "SQL Server", "Angular", "TypeScript"], diagram: ["Booking", "Gateway", "Services"],
  },
  {
    slug: "scheduling-integrations", title: "Scheduling & integrations", category: "Professional experience", type: "Professional experience", group: "professional", tone: "mint", company: "Total e Integrated",
    summary: "Scheduling workflows, external API connections, and confirmation messages.",
    overview: "Booking and scheduling software connected to external scheduling systems.",
    role: "Senior Software Engineer", roleLabel: "My contribution", roleDetail: ["Delivered scheduling and booking workflows.", "Integrated external scheduling APIs and implemented scheduled confirmation emails.", "Added unit tests around core rules and external dependencies."],
    status: { label: "Professional role", text: confidential },
    stack: [".NET", "External APIs", "Unit testing"], diagram: ["Schedule", "Integrate", "Confirm"],
  },
  {
    slug: "operations-systems", title: "Inventory & reporting systems", category: "Professional experience", type: "Professional experience", group: "professional", tone: "pink", company: "FuSoft",
    summary: "Business services and reporting across inventory, accounting, and operations.",
    overview: "Operational software covering inventory, accounting, assets, and reporting.",
    role: "Software Engineer", roleLabel: "My contribution", roleDetail: ["Refactored .NET services across operational domains.", "Designed NServiceBus notifications with message contracts and handlers.", "Improved HQL queries and joins; wrote unit and integration tests for CQRS handlers."],
    status: { label: "Professional role", text: confidential },
    stack: [".NET", "NServiceBus", "NHibernate", "CQRS"], diagram: ["Operations", "Messaging", "Reporting"],
  },
];

export const expertise = [
  { id: "backend", title: "Backend Engineering", tone: "mint" as Tone, builds: "APIs, business workflows, background processing, and integrations with clear responsibilities.", core: ["C#", ".NET", "ASP.NET Core", "REST APIs", "EF Core"], applied: "Booking, reservation, and payment services at Bent Oak Systems; scheduling APIs and confirmation processing at Total e Integrated." },
  { id: "architecture", title: "Architecture & Data", tone: "pink" as Tone, builds: "Boundaries and data models that keep business rules understandable as systems grow.", core: ["Clean Architecture", "DDD", "CQRS", "SOLID", "PostgreSQL", "SQL Server"], applied: "DDD and CQRS in inventory and accounting services at FuSoft; a seven-module modular monolith in my Ecommerce Platform." },
  { id: "frontend", title: "Frontend Development", tone: "blue" as Tone, builds: "Responsive interfaces connected to the services behind them.", core: ["React", "Next.js", "TypeScript", "Angular", "Responsive UI"], applied: "Angular with RxJS and NgRx in enterprise products; React and Next.js websites in my part-time role at GenX Leadership Academy and in this portfolio." },
];
export const learning = "Distributed systems, Model Context Protocol (MCP), and retrieval-augmented generation (RAG).";
