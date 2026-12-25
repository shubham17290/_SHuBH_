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
const DESKTOP_QUERY = '(min-width: 1280px)';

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
        return;
      }
      // Focus trap: background content stays in the tab order behind a
      // scroll-locked page, so cycle Tab between the toggle button and
      // the panel links instead of leaking focus behind the menu.
      if (event.key === 'Tab') {
        const toggle = document.getElementById(MOBILE_MENU_BUTTON_ID);
        const focusables = [
          ...(toggle ? [toggle] : []),
          ...panelRef.current!.querySelectorAll<HTMLElement>('a[href], button'),
        ];
        if (focusables.length === 0) {
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (!first || !last) {
          return;
        }
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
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
    <div id={MOBILE_NAVIGATION_ID} className="xl:hidden">
      <nav
        ref={panelRef}
        aria-label="Mobile"
        className="mobile-menu-panel max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-line/70 bg-background/95 shadow-elevated backdrop-blur-xl sm:max-h-[calc(100dvh-5rem)]"
      >
        <ul className="px-3 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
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
