import { useEffect, useRef } from 'react';

import { navigationItems } from '../../data/navigation';
import {
  MOBILE_MENU_BUTTON_ID,
  MOBILE_NAVIGATION_ID,
} from './MobileMenuButton';
import { NavigationLink } from './NavigationLink';

export interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
}

/** Viewport at/above which the desktop navigation takes over. */
const DESKTOP_QUERY = '(min-width: 1024px)';

/**
 * Mobile navigation panel (Phase 04).
 *
 * Behaviour: closes on Escape (returning focus to the toggle), on
 * route selection, and when the viewport grows to desktop size;
 * locks background scrolling while open and moves focus to the
 * first link when it opens. Renders nothing while closed.
 */
export function MobileNavigation({ open, onClose }: MobileNavigationProps) {
  const panelRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        document.getElementById(MOBILE_MENU_BUTTON_ID)?.focus();
      }
    };

    const desktopQuery = window.matchMedia(DESKTOP_QUERY);
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    desktopQuery.addEventListener('change', handleViewportChange);
    panelRef.current?.querySelector<HTMLElement>('a')?.focus();

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      desktopQuery.removeEventListener('change', handleViewportChange);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <div id={MOBILE_NAVIGATION_ID} className="lg:hidden">
      <nav
        ref={panelRef}
        aria-label="Mobile"
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line/70 bg-background/95 shadow-elevated backdrop-blur-xl sm:max-h-[calc(100dvh-5rem)]"
      >
        <ul className="px-3 py-3">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <NavigationLink item={item} variant="mobile" onNavigate={onClose} />
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
