import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { absoluteSiteUrl, SITE_URL } from '../../lib/site';
import { Navbar } from '../navigation/Navbar';
import { Footer } from './Footer';

/**
 * Per-route document metadata. Without this every SPA route shares the
 * single <title>/description from index.html, so tabs, history and
 * bookmarks are indistinguishable. Also resets scroll and moves focus
 * to <main> on navigation, so keyboard/screen-reader users start at
 * the new page instead of wherever the previous page left focus.
 */
const ROUTE_META: Readonly<Record<string, { title: string; description: string }>> = {
  [ROUTES.home]: {
    title: 'Shubham Maurya — Software Engineer',
    description:
      'Portfolio of Shubham Maurya, a software engineer building for the web — projects, experience, and engineering notes.',
  },
  [ROUTES.about]: {
    title: 'About — Shubham Maurya',
    description:
      'About Shubham Maurya — software engineer with a B.Tech in Computer Science & Engineering, and how he approaches building software.',
  },
  [ROUTES.skills]: {
    title: 'Skills — Shubham Maurya',
    description:
      'Technologies and computer-science areas Shubham Maurya works with, categorised: frontend, backend, data, AI/ML and tools.',
  },
  [ROUTES.projects]: {
    title: 'Selected Projects — Shubham Maurya',
    description:
      'Selected projects by Shubham Maurya — full-stack platforms, AI/ML applications and a trading-systems simulation, with live demos and source.',
  },
  [ROUTES.experience]: {
    title: 'Experience & Education — Shubham Maurya',
    description:
      'Education and building experience of Shubham Maurya — B.Tech in Computer Science & Engineering and work drawn from verified project entries.',
  },
  [ROUTES.journal]: {
    title: 'Journal — Shubham Maurya',
    description: 'Engineering notes from the build: lessons, trade-offs and techniques that held up in practice.',
  },
  [ROUTES.github]: {
    title: 'GitHub — Shubham Maurya',
    description:
      'GitHub profile and repository showcase of Shubham Maurya (@shubham17290) — source code for the projects featured on this portfolio.',
  },
  [ROUTES.contact]: {
    title: 'Contact — Shubham Maurya',
    description: 'Get in touch with Shubham Maurya — email, GitHub and résumé.',
  },
  [ROUTES.resume]: {
    title: 'Résumé — Shubham Maurya',
    description:
      'Printable résumé of Shubham Maurya — software engineer: skills, selected projects and education.',
  },
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? {
      title: 'Page not found — Shubham Maurya',
      description: 'The requested page does not exist on Shubham Maurya\u2019s portfolio.',
    };
    document.title = meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute('content', meta.description);
    document
      .querySelector('meta[property="og:title"]')
      ?.setAttribute('content', meta.title);
    document
      .querySelector('meta[property="og:description"]')
      ?.setAttribute('content', meta.description);
    document
      .querySelector('meta[name="twitter:title"]')
      ?.setAttribute('content', meta.title);
    document
      .querySelector('meta[name="twitter:description"]')
      ?.setAttribute('content', meta.description);

    // Canonical/og:url and absolute og:image are emitted only when the
    // production origin is configured (VITE_SITE_URL). Crawlers that
    // execute JS (Google/Bing) read these; until a domain exists, no
    // invented absolute URL is published.
    const canonicalUrl = absoluteSiteUrl(pathname);
    if (canonicalUrl) {
      let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = canonicalUrl;
      let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
      if (!ogUrl) {
        ogUrl = document.createElement('meta');
        ogUrl.setAttribute('property', 'og:url');
        document.head.appendChild(ogUrl);
      }
      ogUrl.setAttribute('content', canonicalUrl);
      // Social crawlers require an absolute og:image/twitter:image; the
      // static tags in index.html are site-relative.
      const absoluteImage = `${SITE_URL}/og-image.png`;
      document
        .querySelector('meta[property="og:image"]')
        ?.setAttribute('content', absoluteImage);
      document
        .querySelector('meta[name="twitter:image"]')
        ?.setAttribute('content', absoluteImage);
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.getElementById('main-content')?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}

/**
 * Application-level layout (Phases 03–04).
 *
 * Owns the elements every page shares: a skip link (WCAG 2.4.1), the
 * sticky navbar above page content rendering through <Outlet/>, the
 * footer below it, and per-route metadata/scroll/focus management —
 * all inside the ambient background shell. The navbar is sticky
 * (in-flow), so content is never hidden beneath it.
 */
export function AppLayout() {
  return (
    <div className="min-h-screen overflow-x-clip bg-ambient text-foreground-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-sticky focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-body-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>
      <RouteEffects />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="outline-none min-w-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
