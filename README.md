# Shubham Portfolio

A professionally engineered, multi-page developer portfolio built as a
frontend-only application. The visual direction is a **Luxury + Technical
Hybrid**: deep, dark crimson tones paired with precise, technical typography
and layout.

> **Current status — Phase 12 (Final QA & Deployment Preparation):**
> All eight pages are implemented and production-verified (clean
> `npm ci`, typecheck, lint, build, audit all green; all routes and
> SPA deep-linking verified against the production build). A minimal
> `vercel.json` provides the SPA rewrite and baseline security
> headers. The site has **not** been deployed — see Deployment below.
> The projects, skills, education and contact registries are
> populated with verified entries; the experience and journal
> registries stay intentionally empty until verified details are
> supplied.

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
   crawlers (which do not resolve site-relative image URLs). See
   `.env.example`. Until it is set, no absolute URL is emitted.

## Other Scripts

| Command               | Description                       |
| --------------------- | --------------------------------- |
| `npm run typecheck`   | Run strict TypeScript compilation |
| `npm run lint`        | Run ESLint over the project       |

## Project Structure

```text
shubham-portfolio/
├── public/
│   ├── images/
│   ├── projects/
│   └── favicon.svg
├── src/
│   ├── app/                  composition root, providers, central router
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
│   ├── lib/                  utilities (cx, shared date formatting)
│   ├── styles/               tokens.css, backgrounds.css
│   ├── types/                portfolio content type definitions
│   ├── main.tsx              initialization only (mount + styles)
│   └── index.css
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── tailwind.config.ts
├── postcss.config.js
├── eslint.config.js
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
