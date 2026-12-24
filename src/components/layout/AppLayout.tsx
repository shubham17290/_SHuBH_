import { Outlet } from 'react-router-dom';

import { Navbar } from '../navigation/Navbar';

/**
 * Application-level layout (Phases 03–04).
 *
 * Owns the elements every page shares: a skip link (Phase 11
 * accessibility audit, WCAG 2.4.1), the sticky navbar (Phase 04)
 * above page content rendering through <Outlet/>, all inside the
 * ambient background shell from Phase 02. The navbar is sticky
 * (in-flow), so content is never hidden beneath it. A footer remains
 * deferred to its own phase.
 */
export function AppLayout() {
  return (
    <div className="min-h-screen bg-ambient text-foreground-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-sticky focus:rounded-full focus:bg-accent focus:px-5 focus:py-2.5 focus:text-body-sm focus:font-semibold focus:text-background"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Outlet />
      </main>
    </div>
  );
}
