# Mansoureh Esmaeili — Portfolio

A scroll-driven editorial portfolio built with Next.js 16, React 19, TypeScript, and native CSS. GSAP + ScrollTrigger drive scroll storytelling; Framer Motion handles small component interactions. Space Grotesk (headings), Manrope (body), and JetBrains Mono are self-hosted through `next/font/local` (no Google Fonts request during builds).

## Development

Run `npm ci`, then `npm run dev`. Open the URL printed as `Local` in your terminal. The operating system assigns a free port at startup.

Run `npm run build` for the production build and `npm start` to serve it. `npm test` runs content-integrity checks (`tests/`), `npm run typecheck` runs TypeScript, `npm run lint` runs ESLint.

## Editing

- `app/data.ts`: navigation, verified employment history, services, projects (independent and professional), expertise groups, and contact details.
- `app/page.tsx`: home composition — hero, philosophy, selected work gallery, expertise, approach timeline, about, contact.
- `app/globals.css`: design tokens (signature gradient, coral CTA, mint/pink/blue, contrast notes), layouts, breakpoints (≥1024 desktop, 768–1023 tablet, <768 mobile), and reduced-motion rules.
- `app/scroll-scenes.tsx`: all GSAP/ScrollTrigger scenes. Pinned horizontal gallery and hero transition run only on desktop with motion allowed; everything is readable without JavaScript.
- `app/expertise-explorer.tsx`: accessible tabs (arrow keys, Home/End) animated with Framer Motion; every panel stays in the HTML.
- `app/project-visual.tsx`: decorative typographic compositions for projects. Never product screenshots.
- `app/experience-timeline.tsx`: native `details` career timeline.
- `public/images/portfolio-image.png`: portrait used in the hero and About section, optimized with Next.js Image.
- `public/cv/Mansoureh-Esmaeili-CV.pdf`: add the approved CV here and the Download CV buttons appear automatically (`app/cv.ts`).
- `app/opengraph-image.tsx`, `app/robots.ts`, `app/sitemap.ts`: social image, crawler rules, sitemap. Person and CreativeWork JSON-LD live in `app/layout.tsx` and the case-study page.

## Content rules

Independent projects show only facts supplied by the owner or documented in the public repository; CoachMind capabilities are labelled Planned until built; implementation status, features, and outcomes are added only when documented. Professional case studies cover documented responsibilities only.

Lenis is intentionally not used: native scrolling keeps keyboard, assistive technology, and anchor behaviour intact, and ScrollTrigger's scrub smoothing is enough.

`NEXT_PUBLIC_SITE_URL` overrides the canonical/sitemap base (defaults to the Vercel URL). Contact uses email links and requires no backend.
