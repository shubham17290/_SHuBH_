import { ROUTES } from '../../app/routes';
import { navigationItems } from '../../data/navigation';
import { NavigationLink } from './NavigationLink';

/**
 * Horizontal navigation for large viewports (Phase 04).
 *
 * Reads the shared navigationItems registry — labels and paths are
 * defined exactly once, in data/navigation.ts. Contact is excluded
 * here because Navbar renders it as the separate CTA button (same
 * registry entry, same ROUTES.contact destination, one instance).
 */
export function DesktopNavigation() {
  const links = navigationItems.filter((item) => item.href !== ROUTES.contact);

  return (
    <nav aria-label="Primary" className="hidden xl:block">
      <ul className="flex items-center gap-1 2xl:gap-2">
        {links.map((item) => (
          <li key={item.href}>
            <NavigationLink item={item} variant="desktop" />
          </li>
        ))}
      </ul>
    </nav>
  );
}
