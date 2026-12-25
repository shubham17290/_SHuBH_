/**
 * Central route-path registry — the single source of truth for every
 * URL in the application. Router definitions (router.tsx), navigation
 * data (data/navigation.ts), and type definitions all derive from here,
 * so a path can never be duplicated or drift across the codebase.
 */
export const ROUTES = {
  home: '/',
  about: '/about',
  skills: '/skills',
  projects: '/projects',
  experience: '/experience',
  journal: '/journal',
  github: '/github',
  contact: '/contact',
  resume: '/resume',
  notFound: '*',
} as const;

/** Union of every registered internal path. */
export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
