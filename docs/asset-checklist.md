# Portfolio Asset & Verification Checklist

## 1. Approved CV PDF (Required)

- **Expected path:** `public/cv/Mansoureh-Esmaeili-CV.pdf`
- **Behavior:** `app/cv.ts` checks `existsSync(join(process.cwd(), "public", cvPath))`. Once the approved PDF is placed at that path, the **Download CV** button renders automatically in the Hero, About page, Contact page, and homepage Contact section.
- **Note:** No fabricated PDF is included. Ensure the uploaded CV uses the same dates as the portfolio:
  - GenX: September 2026 – Present (Part-time Frontend Developer)
  - Bent Oak Systems: August 2024 – August 2026
  - Total e Integrated: April 2022 – August 2024
  - FuSoft: March 2019 – April 2022
  - Baridsoft: November 2018 – March 2019

## 2. Project Screenshots Checklist

| Project | Current Visual | Needed Assets | Suggested Target Paths |
|---|---|---|---|
| **Ecommerce Platform** | Architecture diagram derived from public repository (`ProjectVisual`) | API Swagger / Scalar endpoint view, integration test / CI run capture, or admin UI once available | `public/images/projects/ecommerce-api.png` |
| **CoachMind — Personal Brand & Digital Growth** | Labelled editorial service composition (`ProjectVisual`) | Approved client site captures, brand-direction deck pages, or live CoachMind landing page screenshot | `public/images/projects/coachmind-home.png` |
| **Portfolio Experience** | Authentic homepage screenshot (`public/images/projects/portfolio-home.png`) | Refresh screenshot after major UI revisions | `public/images/projects/portfolio-home.png` |
| **GenX Web Experiences** | Labelled editorial overview (`ProjectVisual`) | Approved, non-confidential screenshots of public GenX client pages or layout components | `public/images/projects/genx-web.png` |
| **Commercial Backend Roles** (Bent Oak, Total e Integrated, FuSoft) | Labelled confidential editorial compositions | Keep confidential; publish only anonymized diagrams or approved visuals if employer permission is granted | — |

## 3. Adding Screenshots to Case Studies

`app/data.ts` supports both a primary `screenshot` and a multi-image `gallery` array on any `Project` entry, rendered by `ProjectVisual` and `ProjectGallery` in `app/project-visual.tsx` with `next/image` optimization.
