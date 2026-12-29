# Contributing

Thanks for your interest in improving this portfolio. Issues and pull
requests are welcome.

## Getting Started

1. Fork the repository and clone your fork.
2. Install dependencies with `npm ci` (Node.js `^20.19.0 || >=22.12.0`).
3. Start the dev server with `npm run dev`.

## Making Changes

- Create a branch from `main` with a descriptive name, e.g.
  `fix/journal-filter` or `feat/contact-section`.
- Keep changes focused: one concern per pull request.
- Content lives in typed registries under `src/data/` — update the
  registry rather than hard-coding content in components.
- Design values live in `src/styles/tokens.css`; do not hard-code
  colours or spacing that already have a token.
- Add or update colocated Vitest tests (`*.test.ts`) for pure-logic
  changes.

## Before Opening a Pull Request

Run the full verification suite — CI runs the same checks:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

## Pull Requests

- Describe what changed and why, and link any related issue.
- Include screenshots for visual changes.
- Make sure CI is green before requesting review.

## Code of Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md).
By participating, you agree to uphold it.

## Security

Please do not open public issues for security problems — see
[SECURITY.md](SECURITY.md).
