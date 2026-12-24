import { useRoutes, type RouteObject } from 'react-router-dom';

import { AppLayout } from '../components/layout/AppLayout';
import {
  AboutPage,
  ContactPage,
  ExperiencePage,
  GithubPage,
  HomePage,
  JournalPage,
  NotFoundPage,
  ProjectsPage,
  SkillsPage,
} from '../pages';
import { ROUTES } from './routes';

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
      { path: ROUTES.notFound, element: <NotFoundPage /> },
    ],
  },
];

export function AppRouter() {
  return useRoutes(routes);
}
