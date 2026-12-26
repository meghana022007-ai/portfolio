<div align="center">

# Meghana N — Developer Portfolio

*Designed to feel. Built to work.*

A personal portfolio combining editorial typography, restrained charcoal-and-lavender art direction, scroll-driven choreography, and statically generated project case studies.

**[Live Website](https://portfolio-beige-three-7gh9o4foe1.vercel.app/)** &nbsp;&middot;&nbsp; **[LinkedIn](https://www.linkedin.com/in/meghana-n-b208a4321/)** &nbsp;&middot;&nbsp; **[GitHub](https://github.com/meghana022007-ai)** &nbsp;&middot;&nbsp; **[Résumé](./public/resume.pdf)**

![Next.js](https://img.shields.io/badge/Next.js-15-18171F?style=flat-square&logo=nextdotjs&logoColor=F3F0F7)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-18171F?style=flat-square&logo=typescript&logoColor=B4A4D5)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-18171F?style=flat-square&logo=tailwindcss&logoColor=B4A4D5)
![GSAP](https://img.shields.io/badge/GSAP-3.13-18171F?style=flat-square&logo=greensock&logoColor=F3F0F7)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12-18171F?style=flat-square&logo=framer&logoColor=B4A4D5)
![Deployed on Vercel](https://img.shields.io/badge/Vercel-Production-18171F?style=flat-square&logo=vercel&logoColor=F3F0F7)

</div>

---

## Overview

Personal portfolio for **Meghana N**, a Computer Science and Engineering undergraduate at Agni College of Technology focused on frontend development, UI/UX design, and application security.

The visual system is built around a quiet editorial palette (`#101014` charcoal, `#18171F` surface, `#F3F0F7` ivory, `#B4A4D5` lavender accent) paired with **Anton** display headlines, **Fraunces** bold italic accents, and **Inter Tight** interface copy loaded through `next/font/google`.

All portfolio copy, skills, projects, experience entries, academic details, and links are maintained in a single typed module (`src/data/portfolio.ts`).

---

## Project Showcase Screenshots

Three projects featured inside the portfolio include authentic application screenshots stored in `public/projects/`:

| Feathers Badminton | CyberShield Campus | AgriStore |
| :---: | :---: | :---: |
| ![Feathers Badminton storefront screenshot](./public/projects/feathers/cover.webp) | ![CyberShield Campus interface screenshot](./public/projects/cybershield/cover.webp) | ![AgriStore landing platform screenshot](./public/projects/agristore/cover.webp) |
| Equipment e-commerce frontend ([Live](https://feature-kappa.vercel.app/) &middot; [Repo](https://github.com/meghana022007-ai/feathers)) | Campus cybersecurity awareness app (Python / Flask) | Role-based agricultural storage platform ([Live](https://agristore-peach.vercel.app/) &middot; [Repo](https://github.com/meghana022007-ai/agristore)) |

*Note:* **AccessLearn** and **SatQuery AI** currently use typographic editorial concept covers inside the portfolio rather than application screenshots.

---

## Key Features

- **Editorial Hero (`MN.` monogram):** Full-viewport introduction with oversized `MEGHANA` display typography behind a transparent cutout portrait (`public/character-cutout-v6.webp`), restrained cursor-responsive parallax on desktop pointers, direct `Explore my work` and `View résumé` actions, and an immediately visible floating navigation bar.
- **Section-Bounded Sticky About:** Two-column desktop layout keeping the full-body portrait anchored beside the biography, academic highlights (`9.36 / 10` CGPA, derived project count), and three focus areas (`Development`, `Design`, `Security`) using native CSS `position: sticky` before releasing cleanly ahead of Skills.
- **Interactive Skills Exhibition:** Six verified categories (`Frontend Development`, `Programming`, `Backend & Database`, `UI/UX & Accessibility`, `Cybersecurity & Application Security`, `Development Tools`) featuring inline brand SVGs, adaptive count-aware grids, keyboard arrow/`Home`/`End` tab navigation, and direct `Applied in` links to project case studies.
- **Horizontal Project Exhibition & SSG Case Studies:** ScrollTrigger-driven horizontal track on desktop with dynamic scroll distance, segmented jump controls, and a vertical stack on mobile and reduced-motion setups. Each project opens a statically generated `/projects/[slug]` editorial case-study route with `Back to Projects` position restoration.
- **Professional Experience Timeline:** Open, hairline-divided expandable accordion timeline with explicit data-controlled statuses (`Upcoming`, `Ongoing`, `Completed`), proper ARIA semantics (`aria-expanded`, `aria-controls`, `role="region"`), and zero date-based status inference.
- **Education & Credentials:** Editorial academic layout highlighting Agni College of Technology alongside Innovation Ambassador — Foundation Level (MoE's Innovation Cell & AICTE) and Suraksha 2026 volunteering. Includes an accessible `CertificateModal` ready for future approved credential assets.
- **Contact & Minimal Footer:** Direct `mailto:` link, Clipboard API copy control with real success/failure states and `aria-live` announcements, verified LinkedIn/GitHub/résumé links, and a `BACK TO TOP` button routed through Lenis. No contact form or fabricated availability indicators.

---

## Technology Stack

| Layer | Technology | Role in This Repository |
| --- | --- | --- |
| Framework | Next.js `^15.5.4` (App Router) | Static homepage, SSG `/projects/[slug]` routes, Edge `opengraph-image`, metadata, sitemap & robots |
| Language | TypeScript `^5.9.2` | Strict typing across components and centralized content schema |
| Styling | Tailwind CSS `^4.1.13` | Design tokens and responsive layout utilities (`src/app/globals.css`) |
| Scroll & Timelines | GSAP `^3.13.0` + ScrollTrigger | Coordinated reveals, Hero exit, horizontal Projects pin, Contact parallax |
| Smooth Scrolling | Lenis `^1.3.11` | Single global smooth scroll instance synced to `gsap.ticker`, anchor jumps, and `BACK TO TOP` |
| UI Transitions | Framer Motion `^12.23.0` | Skills tab transitions (`layoutId`), Experience accordions, modals, and mobile menu drawer |
| Icons | Lucide React `^0.542.0` + inline SVGs | Interface iconography and brand logos (`src/components/ui/TechLogo.tsx`) |
| Image Tooling | Sharp `^0.34.3` | Used by Next.js `/_next/image` optimization for local static assets |
| Local QA Tooling | `playwright-core`, `@axe-core/playwright`, `lighthouse` | Development dependencies for local browser, accessibility, and performance audits (no committed CI workflow) |

---

## Project Architecture

The codebase separates presentation, motion utilities, and portfolio content with clear library boundaries so multiple animation libraries do not fight over the same DOM property:

- **GSAP + ScrollTrigger** drives scroll-linked choreography, section entrance reveals, and the desktop horizontal project exhibition.
- **Lenis** owns smooth scrolling and is updated via `gsap.ticker` inside `SmoothScroll.tsx`.
- **Framer Motion** handles stateful UI transitions (tabs, accordions, modals, mobile navigation drawer).
- **CSS** handles hover/focus transitions, underline animations, and `/projects/[slug]` arrival (`@keyframes caseStudyEnter`).
- **Centralized Content** in `src/data/portfolio.ts` drives navigation, skills, project cards, SSG case-study routes, `sitemap.xml`, JSON-LD structured data, experience entries, education, and contact links.

---

## Folder Structure

```text
.
├── public/
│   ├── character-cutout-v6.webp     # Optimized transparent portrait (941×1671)
│   ├── projects/
│   │   ├── feathers/cover.webp      # Authentic Feathers Badminton screenshot
│   │   ├── cybershield/cover.webp   # Authentic CyberShield Campus screenshot
│   │   └── agristore/cover.webp     # Authentic AgriStore screenshot
│   └── resume.pdf                   # Public résumé (email, city, LinkedIn, GitHub)
├── src/
│   ├── app/
│   │   ├── globals.css              # Palette tokens, typography, layout & reduced-motion CSS
│   │   ├── icon.svg                 # MN. monogram favicon
│   │   ├── layout.tsx               # Font loaders, viewport-fit, metadata & canonical URL
│   │   ├── not-found.tsx            # Branded 404 page
│   │   ├── opengraph-image.tsx      # 1200×630 Open Graph PNG (Edge runtime)
│   │   ├── page.tsx                 # Main portfolio page + JSON-LD structured data
│   │   ├── robots.ts                # /robots.txt generator
│   │   ├── sitemap.ts               # /sitemap.xml generator
│   │   └── projects/[slug]/page.tsx # SSG case-study route & per-project metadata
│   ├── components/
│   │   ├── character/               # Desktop Hero-bounded CharacterStage
│   │   ├── layout/                  # Floating Navbar & minimal Footer
│   │   ├── projects/                # Shared editorial CaseStudyView
│   │   ├── providers/               # Global Lenis + GSAP ticker provider
│   │   ├── sections/                # Hero, About, Skills, Projects, Experience, Education, Contact, Modals
│   │   └── ui/                      # GrainOverlay, SectionLabel, TechLogo
│   ├── data/
│   │   └── portfolio.ts             # Single source of truth for portfolio data
│   └── lib/
│       ├── cn.ts                    # Classname helper
│       └── motion.ts                # Shared durations, easings & motion helpers
├── next.config.ts                   # Image formats, device sizes & security headers
├── package.json
└── tsconfig.json
```

---

## Local Installation

```bash
git clone https://github.com/meghana022007-ai/portfolio.git
cd portfolio
npm install
npm run dev
```

Open `http://localhost:3000`.

### Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Create an optimized production build (pre-renders 12 static/SSG routes) |
| `npm run start` | Serve the production build locally |
| `npm run lint` | Run ESLint across the repository |
| `npx tsc --noEmit` | Run strict TypeScript validation |

> **macOS note:** If your project directory name contains a colon (`:`), `npm run` / `npx` PATH parsing may fail. Run local binaries directly via `node ./node_modules/...`.

### Environment Variables

None required.

---

## Responsive Design

- Fluid typography using `clamp()`, a 12-column desktop / 8-column tablet / 4-column mobile grid foundation, and `overflow-x: clip` (preserving native CSS sticky positioning).
- Mobile safe-area handling via `viewportFit: "cover"` and `env(safe-area-inset-*)` in the navbar, mobile drawer, case-study header, and footer.
- Dedicated mobile layouts disable desktop horizontal pinning, sticky portrait positioning, and cursor-driven parallax.
- Primary mobile interactive controls are sized for touch usability (`40–44px+`).
- Browser zoom remains enabled (`user-scalable` is not restricted).

---

## Accessibility & Motion Considerations

- Skip-to-content link, semantic landmarks, single-level clear heading hierarchy, and visible `:focus-visible` outlines.
- Keyboard-accessible Skills tabs (`ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` / `Home` / `End`), Experience accordions, Escape-to-close mobile drawer and modals with focus restoration, and `aria-live="polite"` status announcements.
- Full `prefers-reduced-motion` support across CSS, GSAP, Lenis, and Framer Motion (horizontal project pinning is skipped without unmounting the GSAP container).
- All primary content remains readable in SSR HTML without requiring entrance animations to complete (no mandatory preloader, no `opacity: 0` blocking Navbar or active Skills panel).

---

## Performance Optimizations

- Self-hosted Google Fonts (**Anton**, **Fraunces**, **Inter Tight**) via `next/font/google` with `display: "swap"`.
- Optimized WebP assets (`public/character-cutout-v6.webp` at `64 KB`, project screenshots `62–68 KB` each) and Next.js `<Image>` with `image/avif` and `image/webp` formats plus explicit dimensions to prevent layout shift.
- Priority loading limited to the Hero portrait; below-the-fold images lazy-load.
- GPU-composited `transform`/`opacity` motion with `requestAnimationFrame`-throttled scroll listeners and selective `will-change-transform` usage.
- Statically generated HTML for `/` and all five `/projects/[slug]` routes (`103 kB` shared First Load JS).
- **Local production build audit note:** A local Lighthouse CLI run against `http://127.0.0.1:3000` (commit `f5059ee`, lab conditions — not real-user CrUX field data) recorded Desktop `100 / 100 / 100 / 100` (`LCP 0.5 s`, `CLS 0`, `TBT 0 ms`) and Mobile `99 / 100 / 100 / 100` (`LCP 2.3 s`, `CLS 0`, `TBT 10 ms`). Local `@axe-core/playwright` scans recorded `0` violations on Desktop Home, Mobile Home (`390×844`), and `/projects/feathers-badminton`.

---

## SEO Implementation

- Unique page titles, descriptions, `robots: { index: true, follow: true }`, and canonical URLs on `/` and every `/projects/[slug]` route.
- Dynamic `sitemap.xml` (6 URLs) and `robots.txt` via Next.js Metadata Route handlers.
- JSON-LD `@graph` structured data (`WebSite`, `Person`, `ProfilePage`) with XSS-safe `<` escaping containing strictly verified information.
- Dynamic `1200 × 630` Edge Open Graph image (`src/app/opengraph-image.tsx`) and `MN.` monogram favicon (`src/app/icon.svg`).

---

## Deployment & Security Headers

Configured for **Vercel** (zero-config Next.js App Router). `next.config.ts` sets `poweredByHeader: false` and applies the following response headers across all routes:

- `Content-Security-Policy` (`default-src 'self'`, `object-src 'none'`, `frame-ancestors 'self'`, `base-uri 'self'`, `form-action 'self'`)
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: SAMEORIGIN`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`

When connecting a custom domain, update `metadataBase` / `SITE_URL` in `src/app/layout.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts`, and `src/app/page.tsx`.

### Known Dependency Advisories (Unresolved)

A production audit (`npm audit --omit=dev`) reports `0 critical`, `2 high`, and `1 moderate` advisories, intentionally left unforced because remediations require breaking major upgrades:

- **`postcss <=8.5.22`** (High, transitive inside `next@15.5.31`) — build-time CSS compiler operating on trusted local stylesheets only; remediation requires upgrading to `next@16.5.3` (major). `next` is flagged as Moderate solely due to this transitive dependency.
- **`sharp <=0.35.5-rc.1`** (High, `0.34.3` installed in `devDependencies`) — used by Next.js `/_next/image` to optimize local static assets; no `remotePatterns` or user uploads are configured, limiting exposure. Remediation requires upgrading to `sharp@0.35.6` (major).

---

## Author & Contact

**Meghana N** — Chennai, India

- **Portfolio:** [portfolio-beige-three-7gh9o4foe1.vercel.app](https://portfolio-beige-three-7gh9o4foe1.vercel.app/)
- **Email:** [meghana022007@gmail.com](mailto:meghana022007@gmail.com)
- **LinkedIn:** [linkedin.com/in/meghana-n-b208a4321](https://www.linkedin.com/in/meghana-n-b208a4321/)
- **GitHub:** [github.com/meghana022007-ai](https://github.com/meghana022007-ai)
- **Résumé:** [public/resume.pdf](./public/resume.pdf)
