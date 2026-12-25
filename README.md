# Meghana N — Personal Portfolio

A cinematic, editorial personal portfolio for **Meghana N** (Computer Science undergraduate focused on frontend development, UI/UX design, and application security).

## Tech Stack

- **Framework:** Next.js 15 (App Router, SSG for `/projects/[slug]`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4 with centralized design tokens in `src/app/globals.css`
- **Motion:** GSAP + ScrollTrigger, Lenis smooth scrolling, Framer Motion (component states & modals)
- **Icons:** Lucide React + local inline brand SVGs (`src/components/ui/TechLogo.tsx`)
- **Typography:** Anton (display), Fraunces italic (editorial accents), Inter Tight (UI & body) via `next/font/google`

## Project Structure

```text
src/
├── app/
│   ├── globals.css              # Design tokens, typography, layout & reduced-motion rules
│   ├── icon.svg                 # MN. monogram favicon
│   ├── layout.tsx               # Metadata, canonical URL, viewport-fit & font loaders
│   ├── not-found.tsx            # Branded 404 page
│   ├── opengraph-image.tsx      # 1200×630 Open Graph preview image (Edge)
│   ├── page.tsx                 # Main portfolio page + JSON-LD structured data
│   ├── robots.ts                # Robots directives
│   ├── sitemap.ts               # Dynamic XML sitemap (/ and /projects/[slug])
│   └── projects/[slug]/page.tsx # Statically generated editorial case-study routes
├── components/
│   ├── character/               # Desktop Hero CharacterStage (strictly Hero-bounded)
│   ├── layout/                  # Floating Navbar & minimal Footer
│   ├── projects/                # Shared editorial CaseStudyView
│   ├── providers/               # Single global Lenis + GSAP ticker integration
│   ├── sections/                # Hero, About, Skills, Projects, Experience, Education, Contact
│   └── ui/                      # GrainOverlay, SectionLabel, TechLogo
├── data/
│   └── portfolio.ts             # Centralized typed content (identity, skills, projects, experience)
└── lib/
    ├── cn.ts                    # Classname merge helper
    └── motion.ts                # Centralized motion durations, easings & helpers
```

## Updating Content

All portfolio copy, skills, project entries, experience statuses, academic info, and links live in `src/data/portfolio.ts`.

- **Project screenshots:** Place WebP assets in `public/projects/<slug>/cover.webp` and add `src`, `alt`, `width`, and `height` on the corresponding preview entry.
- **Experience statuses:** Explicit data-controlled fields (`upcoming` | `ongoing` | `completed`). Update manually once an internship or role officially commences.
- **Certificates:** Place approved public PDF/image assets in `public/certificates/` and set `certificateUrl` / `certificateType` on the recognition entry to automatically enable the `View Certificate` modal.

## Animation Architecture

- **GSAP + ScrollTrigger:** Hero entrance/exit, section reveals, horizontal desktop Projects pin, Contact bounded parallax.
- **Lenis:** Single global instance synced to `gsap.ticker`; powers anchor navigation and `BACK TO TOP`.
- **Framer Motion:** Skills category tabs (`layoutId`, `initial={false}`), Experience accordions, modals, and mobile navigation drawer.
- **CSS:** Hover, focus, underline transitions, and `/projects/[slug]` arrival (`@keyframes caseStudyEnter`).
- **Accessibility:** Full `prefers-reduced-motion` support across GSAP, Lenis, Framer Motion, and CSS.

## Assets

- `public/character-cutout-v6.webp` — Transparent full-body portrait (`941×1671`, `64 KB`).
- `public/projects/{feathers,cybershield,agristore}/cover.webp` — Authentic cropped project screenshots.
- `public/resume.pdf` — Public résumé (contains email, city, LinkedIn, and GitHub only; no phone number or street address).
- Root `character.webp` and `resume.pdf` are preserved untouched as original source files.

## Local Development & Production Build

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build
npm run start
```

> **Note for macOS folders containing `:`:** If a directory name contains a colon (`:`), `npx`/`npm run` PATH parsing may fail; run local binaries directly via `node ./node_modules/...`.

## Environment Variables

None required.

## Deployment

Configured for **Vercel** (zero-config Next.js App Router). Production security headers (`CSP`, `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `poweredByHeader: false`) are defined in `next.config.ts`. Update `SITE_URL` / `metadataBase` in `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/page.tsx` when connecting a custom domain.
