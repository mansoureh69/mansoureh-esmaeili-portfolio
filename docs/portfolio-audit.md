# Portfolio audit — 27 Nov 2026

Scope: this repository, the live site (mansoureh-esmaeili-portfolio.vercel.app), public GitHub repositories of `mansoureh69`, and the CV sources in `D:\cv` (latest PDF `Backend/mansoureh-esmaeili-software-engineer.pdf`, dated 9 Nov 2026) plus the LinkedIn export of 28 Jul 2026.

## Stack and structure (as found)

Next.js 16 App Router (Cache Components), React 19, TypeScript, native CSS with tokens in `app/globals.css`, GSAP + ScrollTrigger, Framer Motion, lucide-react. Routes: `/`, `/about`, `/services`, `/projects`, `/projects/[slug]` (6 static), `/contact`, `robots.txt`, `sitemap.xml`. Server components throughout; client leaves: navigation, mobile menu, expertise tabs, scroll scenes. No tests, no contact backend (mailto only), no analytics.

## Findings

### Critical
1. **Career dates disagree across sources** (site, LinkedIn export, latest CV). Not changed silently — see the table below; needs confirmation.
2. **No downloadable CV.** Recruiter conversion path ends at email. Several CV PDFs exist locally; none is marked approved.
3. **Featured project evidence was thin.** Ecommerce Platform has a substantial public repository (7 modules, ADRs, architecture/integration tests, CI) that the site did not use or link.

### High
4. No canonical URL, no `metadataBase`, no Open Graph image, no structured data (Person / CreativeWork). Live `robots.txt` has no sitemap reference.
5. Portrait existed only in About; hero had no human presence — weak first-impression trust signal.
6. Navigation lacked Career and Services; CTA wording inconsistent ("Let’s connect" vs "Start a conversation").
7. Services section absent from the home page; services copy was not written for non-technical buyers (no "what you receive").
8. CoachMind was described in one line; the planned product scope was not stated, and planned vs implemented was not explicit.
9. Secondary text token `#777382` on `#F7F8FC` measures ~4.4:1 — just under WCAG AA for body text. Used only for large/label text; body copy uses a slightly darker `#696575` (5.3:1).

### Medium
10. Headline serif (Fraunces) read as editorial-literary rather than engineering-led; brief prefers Space Grotesk/Satoshi.
11. Expertise did not show where each skill was applied, nor separate current learning.
12. Approach copy generic; did not match the four-stage brief.
13. 1.9 MB PNG portrait duplicated in `public/` (`portrait.png` and `images/portfolio-image.png`). Served through `next/image`, but the duplicate is dead weight.
14. Case study template lacked problem/role/decisions/status structure; no links to source.

### Low
15. Unused fonts and SVGs from the Next.js starter in `public/`.
16. `/contact?service=` query parameter is ignored by the contact page.
17. No automated checks guarding content rules (e.g. planned features shown as built).

## Career-history discrepancies (need your confirmation)

| Role | Site (before) | LinkedIn export (Jul 2026) | Latest CV (Nov 2026) |
|---|---|---|---|
| GenX Leadership Academy | — | — | Frontend Developer (Part-time), Germany · Remote, **Sep 2026 – Present** |
| Bent Oak Systems | Senior Software Engineer, UK / Remote, Aug 2024 – **Sep 2026** | Full-stack Developer, London Area, Aug 2024 – **Jul 2026** | Senior Software Engineer, Remote, Aug 2024 – **Aug 2026** |
| Total e Integrated | Senior Software Engineer, Apr **2023** – Aug 2024 | Senior Frontend Developer, Apr **2023** – Aug 2024 | Senior Software Engineer, Apr **2022** – Aug 2024 |
| FuSoft | Software Engineer, Mar **2018** – Apr **2023** | Full-stack Developer, Mar **2018** – Apr **2023** | Software Engineer, Mar **2019** – Apr **2022** |
| Baridsoft | Software Engineer, **Oct 2016** – Mar **2018** | Full-stack Developer, **Oct 2016** – Mar **2018** | **Junior** Software Engineer, **Nov 2018** – Mar **2019** |

The site keeps its existing dates and titles (they match LinkedIn except Bent Oak's end month). GenX was added from the latest CV only. Note: the CV's 2018 start conflicts with "8+ years" only loosely; the LinkedIn/site dates imply ~10 years.

## Assets still needed

- Approved CV PDF (place at `public/cv/Mansoureh-Esmaeili-CV.pdf`; the Download CV button appears automatically).
- Genuine screenshots: Ecommerce admin/API, CoachMind (any stage), this site.
- CoachMind: which planned capabilities, if any, are implemented; repository or demo link.
- Confirmation of the career table above.

## Implemented (27 Nov 2026)

- Findings 3–17 addressed: hero with portrait and new positioning; nav Home/Work/Expertise/Career/About/Services/Contact + "Let’s work together"; Space Grotesk headings; tokens incl. #777382/#E7E5ED/#FFFFFF and disabled button state; Career section with GenX; home Services; 10-part case-study template; Ecommerce enriched from the repo with a source link; CoachMind scope labelled Planned; expertise shows where each skill was applied and separates current learning; canonical URLs, OG image, Person/CreativeWork JSON-LD, robots sitemap; `?service=` prefills the email subject; duplicate portrait, Fraunces, and starter SVGs removed; `npm test` guards content rules.
- Still open: findings 1–2 (career confirmation, approved CV), real screenshots.
