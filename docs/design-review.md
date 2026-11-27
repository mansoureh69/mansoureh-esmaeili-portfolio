# Engineering Atelier redesign

## Direction

Graphite & Citron was selected after comparing identical hero compositions in Cobalt, Citron, and Vermilion. Each study also includes the same representative booking-platform card. The review-only studies live at `/design/palette-preview.html`; the actual website remains a Next.js application.

Graphite supports depth and concentrated project presentations. Citron distinguishes primary actions and selected states. All pages use the same neutral family and semantic tokens in `app/globals.css`. Text and interactions are intentionally larger than in the original design.

The Pinterest reference could not be inspected reliably: the earlier browser attempt showed a login modal, and the later native-window inspection failed. No Lumora specification or screenshot was supplied beyond the written description. No claim is made that this reproduces either reference.

## Palette contrast

Ratios calculated using the WCAG relative-luminance formula:

| Combination | Ratio |
| --- | --- |
| Cobalt body: #171C24 / #F4F5F7 | 15.68:1 |
| Cobalt CTA: white / #3155D9 | 6.12:1 |
| Vermilion body: #252323 / #F6F4F1 | 14.24:1 |
| Vermilion CTA: white / #B93E2B | 5.55:1 |
| Citron body: #F1F3EE / #191D21 | 15.17:1 |
| Secondary text: #B2BABB / #191D21 | 8.58:1 |
| Secondary text on raised surface: #B2BABB / #272D32 | 7.05:1 |
| Accent text on raised surface: #C9DF72 / #272D32 | 9.47:1 |
| Primary CTA: #191D21 / #C9DF72 | 11.53:1 |
| Hover CTA: #191D21 / #D9ED8C | 13.27:1 |
| Focus ring against raised surface: #E1F393 / #272D32 | 11.57:1 |

## Content boundaries

Employment history and contributions use the expanded user brief supplied on November 22, 2026. The optional approximate coverage metric is omitted. Current residence is not inferred from employer locations. No resume download is shown because there is no verified PDF asset.

Flower-shop and CoachMind could not be inspected through available public web access. They are not presented as completed or verified projects. The three professional case studies remain, using clearly labeled conceptual diagrams. These are illustrative relationships, not internal architecture diagrams or product screenshots.

## Interaction decisions

- Architecture tabs support clicks, arrow keys, Home, and End, with an associated tab panel.
- Project details respond to desktop pointer entry and link focus. A disclosure button provides the same information on touch and keyboard and can pin it open.
- Native details/summary elements expose career contributions without requiring JavaScript.
- The mobile menu closes on navigation, supports Escape, and returns focus to its trigger. It is an anchored menu, not a modal, so page scrolling remains available.
- CSS entrance and scroll animations respect reduced motion. Unsupported scroll-animation browsers receive static content. No hydration-time DOM mutation is used.
- Contact links use a real mailto destination. No simulated form submission or delivery claim exists.

## Local operation

Use `npm run dev` for development and `npm run build` followed by `npm start` for production. Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin before deployment to populate the sitemap.

## Validation completed

- Final production build passed with TypeScript and all 15 generated pages, including the three case-study routes and metadata routes.
- Desktop homepage inspected at 1440px. Mobile homepage and navigation inspected at 390px.
- At 320px: homepage, projects, booking case study, about, services, and contact rendered without horizontal document overflow.
- Architecture layer clicks, arrow-key selection, and Home behavior checked.
- Project engineering details expanded and collapsed with Enter, and expanded with a touch-style click.
- Experience entries expanded with the keyboard and displayed the supplied contributions.
- Mobile menu closed with Escape and restored focus to SUMMARY; selecting Projects closed the menu and reached the correct route.
- Fresh-load console check reported no new errors or warnings after fixing the scroll-behavior attribute and replacing the initial reveal approach.
- Reduced-motion behavior is defined for every animation and transition; CSS fallback is static when scroll-timeline animation is unsupported. No OS preference was changed for this check.
- Screenshots are saved under `docs/screenshots`, including three comparable hero/project palette studies and final desktop/mobile views.

No new unit-test suite was added for this presentation change. No deployment was performed.
