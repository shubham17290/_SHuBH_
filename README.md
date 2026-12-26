# Shubham Portfolio

A professionally engineered, multi-page developer portfolio built as a
frontend-only application. The visual direction is a **Luxury + Technical
Hybrid**: deep, dark crimson tones paired with precise, technical typography
and layout.

[![CI](https://img.shields.io/github/actions/workflow/status/shubham17290/_SHuBH_/ci.yml?branch=main&label=CI)](https://github.com/shubham17290/_SHuBH_/actions)
[![Live Site](https://img.shields.io/badge/Live-Demo-680311)](https://shubham-portfolio-rho-six.vercel.app)
[![React](https://img.shields.io/badge/React-18.3-160000)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF)](https://vite.dev)

<img src="public/og-image.png" alt="Shubham Maurya portfolio — preview" width="720" />

**Live:** https://shubham-portfolio-rho-six.vercel.app

> **Current status — Phase 12 (Final QA & Deployment Preparation):**
> All pages are implemented and production-verified (clean
> `npm ci`, typecheck, lint, unit tests, build — all green; the
> same suite runs in CI on GitHub). All routes and SPA deep-linking
> are verified against the production build. `vercel.json` provides
> the SPA rewrite and security headers (CSP with no third-party
> origins — fonts are self-hosted). The site is deployed on Vercel at
> https://shubham-portfolio-rho-six.vercel.app (`main` auto-deploys;
> `VITE_SITE_URL` is configured, so canonical URLs, `sitemap.xml` and
> the `robots.txt` Sitemap line are emitted) — see Deployment below.
> The projects, skills, experience, education, certifications, profile,
> and contact registries are populated with verified entries, and
> `/resume` offers downloadable 1-page A4 ATS PDFs (Full Stack &
> Software/AI at `/resume.pdf` and under `/resume/`), plain-text ATS
> copy, and a print-ready view. The journal publishes three articles
> drawn from verified project work (Supabase RLS in ORB OS, BlogSpace
> testing, and NewsGuard AI).

## Technology Stack

| Concern          | Choice                                  |
| ---------------- | --------------------------------------- |
| UI library       | React 18.3                              |
| Language         | TypeScript 5.9 (strict mode)            |
| Build tool       | Vite 7                                  |
| Styling          | Tailwind CSS 3.4 + PostCSS + Autoprefixer |
| Routing          | React Router 7                          |
| Animation        | Framer Motion 11                        |
| Icons            | Lucide React                            |
| Fonts            | Self-hosted via Fontsource (Fraunces Variable, Inter, JetBrains Mono) |
| Testing          | Vitest (unit tests colocated with sources) |
| CI               | GitHub Actions (typecheck, lint, tests, build) |
| Linting          | ESLint 9 (flat config) + typescript-eslint |

No backend, database, or UI component framework is used.

## Prerequisites

- Node.js `^20.19.0 || >=22.12.0` (required by Vite 7)
- npm `>= 9.0.0`

## Installation

```bash
npm install
```

## Development

Start the Vite development server (http://localhost:5173):

```bash
npm run dev
```

## Production Build

Type-check, then produce an optimized production build in `dist/`:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deployment (Vercel)

The project is prepared for Vercel (Vite preset). `vercel.json` in the
repo root carries the SPA rewrite (client-side routes must serve
`index.html` on direct navigation/refresh) and baseline security
headers — no other configuration is required.

1. Push the repository to GitHub (see the Phase 12 report for the
   exact git status — nothing is committed yet by design).
2. In Vercel: **Add New → Project**, import the repository.
3. Framework preset **Vite**; Build Command `npm run build`; Output
   Directory `dist`; Install Command `npm ci`. No environment
   variables are needed (the app reads none).
4. Deploy. Vercel assigns a `*.vercel.app` URL.
5. Verify: open `/`, then directly open (and hard-refresh) each of
   `/about`, `/skills`, `/projects`, `/experience`, `/journal`,
   `/github`, `/contact` — each must load the app, not a 404.
6. Custom domain later: Project → Settings → Domains, follow the
   DNS instructions for your registrar, then set the domain as
   `VITE_SITE_URL` (step 7) — no code change is needed.
7. **Canonical/SEO metadata (recommended):** after the first deploy
   assigns your URL (e.g. `https://shubham-portfolio.vercel.app`),
   add `VITE_SITE_URL=https://shubham-portfolio.vercel.app` (or your
   custom domain, no trailing slash) under Project → Settings →
   Environment Variables (Production + Preview) and redeploy. The app
   then emits a per-route `<link rel="canonical">` plus `og:url`, and
   sends absolute `og:image` / `twitter:image` URLs to social
   crawlers (which do not resolve site-relative image URLs). The same
   variable makes each build generate `sitemap.xml` (all real routes,
   derived from the central routes registry) and append a `Sitemap:`
   line to `robots.txt`. See `.env.example`. Until it is set, no
   absolute URL is emitted anywhere.

## Other Scripts

| Command               | Description                       |
| --------------------- | --------------------------------- |
| `npm run typecheck`   | Run strict TypeScript compilation |
| `npm run lint`        | Run ESLint over the project       |
| `npm test`            | Run the Vitest unit tests once    |
| `npm run test:watch`  | Run the unit tests in watch mode  |

## Testing

Unit tests run with Vitest. Test files are colocated with the modules
they cover (`*.test.ts` next to the source) and cover the pure logic
layers: class-name composition (`lib/utils`), date formatting
(`lib/dates`), site-URL handling (`lib/site`), sitemap generation
(`lib/sitemap`), project/journal filtering and GitHub-repository
derivation. GitHub Actions runs the same verification suite on every
push and pull request (`.github/workflows/ci.yml`): typecheck, lint,
unit tests and a production build.

## Project Structure

```text
shubham-portfolio/
├── .github/
│   └── workflows/
│       └── ci.yml            typecheck, lint, tests, build on push/PR
├── public/
│   ├── images/
│   ├── projects/
│   ├── robots.txt
│   └── favicon.svg
├── src/
│   ├── app/                  composition root, providers, central router, error boundary
│   │   ├── App.tsx
│   │   ├── router.tsx
│   │   ├── routes.ts         single source of truth for every URL
│   │   └── providers/
│   ├── assets/
│   ├── components/
│   │   ├── common/           PagePlaceholder (routing verification)
│   │   ├── layout/           AppLayout, Container, Section
│   │   ├── navigation/       Navbar, Desktop/MobileNavigation, links
│   │   └── ui/               Button, Card, Badge, Divider
│   ├── pages/                one composition-only component per route
│   ├── sections/             home/, about/, skills/, projects/, experience/, journal/, github/, contact/
│   ├── data/                 typed static registries (content later)
│   ├── hooks/
│   ├── lib/                  utilities (cx, date formatting, site URL, sitemap) with colocated *.test.ts unit tests
│   ├── styles/               tokens.css, backgrounds.css
│   ├── types/                portfolio content type definitions
│   ├── main.tsx              initialization only (fonts + mount + styles)
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts            dev-server posture + sitemap/robots build plugin
├── tailwind.config.ts
├── postcss.config.js
├── eslint.config.js
├── vercel.json               SPA rewrite, security headers, asset caching
├── .gitignore
└── README.md
```

Empty extension folders contain a `.gitkeep` file so the intended structure
is preserved in version control until later phases populate them.

## Design System (Phase 02)

`src/styles/tokens.css` is the single source of truth for design tokens
(colours, fluid typography scale, spacing, radii, shadows, gradients,
transitions, z-index, container widths). `tailwind.config.ts` maps its
utilities onto those variables via RGB channels, so values are defined
exactly once. Global element defaults, focus states, and reduced-motion
handling live in `src/index.css`; ambient glow/grid helpers live in
`src/styles/backgrounds.css`.

Typography: **Fraunces** (display serif), **Inter** (sans), and
**JetBrains Mono** (technical/mono), loaded from Google Fonts with system
fallbacks. Scale utilities: `text-display`, `text-h1`–`text-h4`,
`text-body-lg`, `text-body`, `text-body-sm`, `text-caption`, `text-overline`.

Reusable primitives (no page-specific components yet):

- `components/ui/Button.tsx` — variants × sizes,≥40px targets, focus ring
- `components/ui/Card.tsx` — default/elevated/outline/interactive surfaces
- `components/ui/Badge.tsx` — mono overline badges with optional dot
- `components/ui/Divider.tsx` — gradient hairlines, optional centre label
- `components/layout/Container.tsx` — centred measure, fluid gutters
- `components/layout/Section.tsx` — tokenised vertical rhythm + container

The approved palette:

| Token                 | Value     | Usage              |
| --------------------- | --------- | ------------------ |
| `--color-bg-primary`  | `#160000` | Primary background |
| `--color-bg-secondary`| `#220300` | Secondary background |
| `--color-bg-card`     | `#260609` | Card background    |
| `--color-crimson`     | `#680311` | Primary crimson    |
| `--color-accent`      | `#D94B62` | Accent             |
| `--color-text-primary`| `#F8F1EF` | Primary text       |
| `--color-text-secondary` | `#B9A5A5` | Secondary text  |
| `--color-border`      | `#54232A` | Border             |
