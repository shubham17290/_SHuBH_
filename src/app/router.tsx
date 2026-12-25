import { Suspense, lazy } from 'react';
import { useRoutes, type RouteObject } from 'react-router-dom';

import { AppLayout } from '../components/layout/AppLayout';
import { Section } from '../components/layout/Section';
import { ErrorBoundary } from './ErrorBoundary';
import { ROUTES } from './routes';

import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';

// Non-home pages load on demand: the previous single bundle shipped
// every page (and all of framer-motion's dependents reachable only
// from them) to every first visitor.
const AboutPage = lazy(() =>
  import('../pages/AboutPage').then((module) => ({ default: module.AboutPage })),
);
const SkillsPage = lazy(() =>
  import('../pages/SkillsPage').then((module) => ({ default: module.SkillsPage })),
);
const ProjectsPage = lazy(() =>
  import('../pages/ProjectsPage').then((module) => ({ default: module.ProjectsPage })),
);
const ExperiencePage = lazy(() =>
  import('../pages/ExperiencePage').then((module) => ({ default: module.ExperiencePage })),
);
const JournalPage = lazy(() =>
  import('../pages/JournalPage').then((module) => ({ default: module.JournalPage })),
);
const GithubPage = lazy(() =>
  import('../pages/GithubPage').then((module) => ({ default: module.GithubPage })),
);
const ContactPage = lazy(() =>
  import('../pages/ContactPage').then((module) => ({ default: module.ContactPage })),
);
const ResumePage = lazy(() =>
  import('../pages/ResumePage').then((module) => ({ default: module.ResumePage })),
);

/**
 * Centralised route configuration (Phase 03).
 *
 * Every page renders inside the shared AppLayout, so the ambient
 * background and design system apply uniformly. Unknown paths fall
 * through to NotFoundPage instead of redirecting. Page components
 * contain no routing concerns; paths live only in routes.ts.
 */
const routes: RouteObject[] = [
  {
    element: <AppLayout />,
    children: [
      { path: ROUTES.home, element: <HomePage /> },
      { path: ROUTES.about, element: <AboutPage /> },
      { path: ROUTES.skills, element: <SkillsPage /> },
      { path: ROUTES.projects, element: <ProjectsPage /> },
      { path: ROUTES.experience, element: <ExperiencePage /> },
      { path: ROUTES.journal, element: <JournalPage /> },
      { path: ROUTES.github, element: <GithubPage /> },
      { path: ROUTES.contact, element: <ContactPage /> },
      { path: ROUTES.resume, element: <ResumePage /> },
      { path: ROUTES.notFound, element: <NotFoundPage /> },
    ],
  },
];

function PageLoadingFallback() {
  return (
    <Section spacing="lg" aria-busy="true" aria-label="Loading page">
      <p className="font-mono text-overline text-foreground-secondary uppercase">Loading…</p>
    </Section>
  );
}

export function AppRouter() {
  return (
    // Boundary sits above Suspense so a failed lazy-chunk fetch (stale
    // deploy) or any page render error gets a recoverable fallback
    // instead of a blank page or a stuck "Loading…" screen.
    <ErrorBoundary>
      <Suspense fallback={<PageLoadingFallback />}>{useRoutes(routes)}</Suspense>
    </ErrorBoundary>
  );
}
