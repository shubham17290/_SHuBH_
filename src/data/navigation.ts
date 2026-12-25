import { ROUTES } from '../app/routes';
import type { NavigationItem } from '../types';

/**
 * Primary navigation destinations (data only). Experience and Journal
 * are deliberately absent while their registries are unpopulated —
 * equal-weight links to empty pages waste the visitor's clicks; both
 * routes still exist and rejoin this list when they have content.
 * Hrefs derive from the central route registry.
 */
export const navigationItems: readonly NavigationItem[] = [
  { label: 'Home', href: ROUTES.home },
  { label: 'About', href: ROUTES.about },
  { label: 'Skills', href: ROUTES.skills },
  { label: 'Projects', href: ROUTES.projects },
  { label: 'GitHub', href: ROUTES.github },
  { label: 'Contact', href: ROUTES.contact },
];
