import { ROUTES } from '../app/routes';
import type { NavigationItem } from '../types';

/**
 * Primary navigation destinations (data only — no navigation UI exists
 * until its own phase). Hrefs derive from the central route registry.
 */
export const navigationItems: readonly NavigationItem[] = [
  { label: 'Home', href: ROUTES.home },
  { label: 'About', href: ROUTES.about },
  { label: 'Skills', href: ROUTES.skills },
  { label: 'Projects', href: ROUTES.projects },
  { label: 'Experience', href: ROUTES.experience },
  { label: 'Journal', href: ROUTES.journal },
  { label: 'GitHub', href: ROUTES.github },
  { label: 'Contact', href: ROUTES.contact },
];
