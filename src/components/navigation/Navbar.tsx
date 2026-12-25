import { useCallback, useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { cx } from '../../lib/utils';
import { Container } from '../layout/Container';
import { getButtonClassName } from '../ui/buttonStyles';
import { DesktopNavigation } from './DesktopNavigation';
import {
  MOBILE_NAVIGATION_ID,
  MobileMenuButton,
} from './MobileMenuButton';
import { MobileNavigation } from './MobileNavigation';

/**
 * Application navbar (Phase 04): sticky, translucent deep-burgundy bar
 * with backdrop blur over the ambient background. Brand left; desktop
 * links + Contact CTA right on large viewports; disclosure menu below.
 * Sticky (in-flow) positioning means page content is never hidden
 * beneath it — no spacer or padding compensation is required.
 */
export function Navbar() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();

  const closeMobileMenu = useCallback(() => {
    setIsMobileOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setIsMobileOpen((wasOpen) => !wasOpen);
  }, []);

  // Any route change (link tap, back/forward, programmatic) closes the menu.
  useEffect(() => {
    setIsMobileOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-sticky border-b border-line/70 bg-background/75 shadow-sm backdrop-blur-xl">
      <Container
        size="xl"
        className="flex h-16 items-center justify-between gap-4 sm:h-20"
      >
        <Link
          to={ROUTES.home}
          aria-label="Shubham — home"
          className="shrink-0 font-display text-lg font-semibold tracking-[0.22em] text-foreground-primary uppercase transition-colors duration-base ease-standard hover:text-accent"
        >
          SHUBHAM<span aria-hidden="true" className="text-accent">.</span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <DesktopNavigation />
          <NavLink
            to={ROUTES.contact}
            onClick={closeMobileMenu}
            aria-label="Contact Shubham"
            className={({ isActive }) =>
              cx(
                getButtonClassName('primary', 'sm'),
                'max-xl:hidden px-4 sm:px-6',
                isActive && 'bg-accent text-background',
              )
            }
          >
            Contact
          </NavLink>
          <MobileMenuButton
            open={isMobileOpen}
            onToggle={toggleMobileMenu}
            controlsId={MOBILE_NAVIGATION_ID}
          />
        </div>
      </Container>

      <MobileNavigation open={isMobileOpen} onClose={closeMobileMenu} />
    </header>
  );
}
