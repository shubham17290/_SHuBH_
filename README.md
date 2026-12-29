# Shubham Maurya — Developer Portfolio

A professionally engineered, multi-page developer portfolio for
**Shubham Maurya** (Full Stack & AI/ML Developer), built as a
frontend-only application. The visual direction is a **Luxury +
Technical Hybrid**: deep, dark crimson tones paired with precise,
technical typography and layout.

[![CI](https://img.shields.io/github/actions/workflow/status/shubham17290/_SHuBH_/ci.yml?branch=main&label=CI)](https://github.com/shubham17290/_SHuBH_/actions)
[![Live Site](https://img.shields.io/badge/Live-Demo-680311)](https://shubham-portfolio-rho-six.vercel.app)
[![React](https://img.shields.io/badge/React-18.3-160000)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF)](https://vite.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

<img src="public/og-image.png" alt="Shubham Maurya portfolio — preview" width="720" />

**Live:** https://shubham-portfolio-rho-six.vercel.app

## Highlights

- **Multi-page experience** — Home, About, Skills, Projects,
  Experience, Journal, GitHub, Resume and Contact, with a central
  routes registry as the single source of truth for every URL.
- **Verified content registries** — projects, skills, experience,
  education, certifications, profile and contact data live in typed
  static registries under `src/data/`.
- **Resume downloads** — `/resume` offers 1-page A4 ATS PDFs
  (Full Stack and Software/AI variants), plain-text ATS copy and a
  print-ready view.
- **Journal** — articles drawn from verified project work (Supabase
  RLS in ORB OS, BlogSpace testing, NewsGuard AI).
- **SEO-ready** — per-route canonical URLs, Open Graph/Twitter cards,
  generated `sitemap.xml` and `robots.txt` when `VITE_SITE_URL` is set.
- **Self-hosted fonts** — Fraunces, Inter and JetBrains Mono via
  Fontsource; no third-party font origins, so the CSP stays tight.
- **Tested & CI-verified** — Vitest unit tests colocated with the
  logic they cover; GitHub Actions runs typecheck, lint, tests and
  the production build on every push and pull request.

## Technology Stack

| Concern    | Choice                                                          |
| ---------- | --------------------------------------------------------------- |
| UI library | React 18.3                                                      |
| Language   | TypeScript 5.9 (strict mode)                                    |
| Build tool | Vite 7                                                          |
| Styling    | Tailwind CSS 3.4 + PostCSS + Autoprefixer                       |
| Routing    | React Router 7                                                  |
| Animation  | Framer Motion 11                                                |
| Icons      | Lucide React                                                    |
| Fonts      | Self-hosted via Fontsource (Fraunces, Inter, JetBrains Mono)    |
| Testing    | Vitest (unit tests colocated with sources)                      |
| CI         | GitHub Actions (typecheck, lint, tests, build)                  |
| Linting    | ESLint 9 (flat config) + typescript-eslint                      |
| Hosting    | Vercel (`main` auto-deploys)                                    |

No backend, database, or UI component framework is used.

## Getting Started

### Prerequisites

- Node.js `^20.19.0 || >=22.12.0` (required by Vite 7)
- npm `>= 9.0.0`

### Installation

```bash
git clone https://github.com/shubham17290/_SHuBH_.git
cd _SHuBH_
npm ci
```

### Development

Start the Vite development server (http://localhost:5173):

```bash
npm run dev
```

### Production Build

Type-check, then produce an optimized production build in `dist/`:

```bash
npm run build
npm run preview
```

## Scripts

| Command               | Description                       |
| --------------------- | --------------------------------- |
| `npm run dev`         | Start the Vite dev server         |
| `npm run build`       | Type-check + production build     |
| `npm run preview`     | Preview the production build      |
| `npm run typecheck`   | Run strict TypeScript compilation |
| `npm run lint`        | Run ESLint over the project       |
| `npm test`            | Run the Vitest unit tests once    |
| `npm run test:watch`  | Run the unit tests in watch mode  |

## Testing

Unit tests run with Vitest. Test files are colocated with the modules
they cover (`*.test.ts` next to the source) and cover the pure logic
layers: class-name composition (`lib/utils`), date formatting
(`lib/dates`), site-URL handling (`lib/site`), sitemap generation
(`lib/sitemap`), project/journal filtering, resume text and
GitHub-repository derivation. GitHub Actions runs the same
verification suite on every push and pull request
(`.github/workflows/ci.yml`): typecheck, lint, unit tests and a
production build.

## Project Structure

```text
_SHuBH_/
├── .github/
│   ├── workflows/ci.yml      typecheck, lint, tests, build on push/PR
│   ├── ISSUE_TEMPLATE/       bug report + feature request forms
│   └── dependabot.yml        weekly npm + Actions updates
├── public/
│   ├── projects/             project screenshots
│   ├── resume/               downloadable resume PDFs + ATS text
│   ├── og-image.png          social preview image
│   └── favicon.svg
├── src/
│   ├── app/                  composition root, providers, central router, error boundary
│   ├── assets/               profile imagery
│   ├── components/           layout, navigation and UI primitives
│   ├── pages/                one composition-only component per route
│   ├── sections/             home/, about/, skills/, projects/, experience/, journal/, github/, contact/
│   ├── data/                 typed static content registries
│   ├── lib/                  utilities with colocated *.test.ts unit tests
│   ├── styles/               design tokens + ambient backgrounds
│   ├── types/                portfolio content type definitions
│   ├── main.tsx              initialization only (fonts + mount + styles)
│   └── index.css
├── index.html
├── package.json
├── vite.config.ts            dev-server posture + sitemap/robots build plugin
├── tailwind.config.ts
├── vercel.json               SPA rewrite, security headers, asset caching
└── README.md
```

## Design System

`src/styles/tokens.css` is the single source of truth for design
tokens (colours, fluid typography scale, spacing, radii, shadows,
gradients, transitions, z-index, container widths).
`tailwind.config.ts` maps its utilities onto those variables via RGB
channels, so values are defined exactly once. Global element
defaults, focus states and reduced-motion handling live in
`src/index.css`; ambient glow/grid helpers live in
`src/styles/backgrounds.css`.

Typography: **Fraunces** (display serif), **Inter** (sans) and
**JetBrains Mono** (technical/mono), self-hosted via Fontsource with
system fallbacks.

| Token                  | Value     | Usage              |
| ---------------------- | --------- | ------------------ |
| `--color-bg-primary`   | `#160000` | Primary background |
| `--color-bg-secondary` | `#220300` | Secondary background |
| `--color-bg-card`      | `#260609` | Card background    |
| `--color-crimson`      | `#680311` | Primary crimson    |
| `--color-accent`       | `#D94B62` | Accent             |
| `--color-text-primary` | `#F8F1EF` | Primary text       |
| `--color-text-secondary` | `#B9A5A5` | Secondary text   |
| `--color-border`       | `#54232A` | Border             |

## Deployment (Vercel)

The project is deployed on Vercel and `main` auto-deploys.
`vercel.json` in the repo root carries the SPA rewrite (client-side
routes must serve `index.html` on direct navigation/refresh),
baseline security headers and asset caching — no other configuration
is required.

- Framework preset **Vite**; Build Command `npm run build`; Output
  Directory `dist`; Install Command `npm ci`.
- **Canonical/SEO metadata:** set
  `VITE_SITE_URL=https://shubham-portfolio-rho-six.vercel.app`
  (Production + Preview, no trailing slash) so each build emits
  per-route canonical URLs, absolute `og:image` / `twitter:image`
  URLs, `sitemap.xml` and the `robots.txt` Sitemap line. See
  `.env.example`.
- Verify after a deploy: open `/`, then directly open (and
  hard-refresh) each of `/about`, `/skills`, `/projects`,
  `/experience`, `/journal`, `/github`, `/resume`, `/contact` — each
  must load the app, not a 404.

## Contributing

Issues and pull requests are welcome. Please read
[CONTRIBUTING.md](CONTRIBUTING.md) first, and follow the
[Code of Conduct](CODE_OF_CONDUCT.md). For security issues, see
[SECURITY.md](SECURITY.md) instead of opening a public issue.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for release history.

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.

## Author

**Shubham Maurya** — Full Stack & AI/ML Developer

- Portfolio: https://shubham-portfolio-rho-six.vercel.app
- GitHub: [@shubham17290](https://github.com/shubham17290)
- LinkedIn: [shubham-maurya-99325b380](https://www.linkedin.com/in/shubham-maurya-99325b380/)
