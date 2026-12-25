import { Menu, X } from 'lucide-react';

/** DOM ids shared between the toggle button and the mobile panel. */
export const MOBILE_MENU_BUTTON_ID = 'mobile-menu-button';
export const MOBILE_NAVIGATION_ID = 'mobile-navigation';

export interface MobileMenuButtonProps {
  open: boolean;
  onToggle: () => void;
  controlsId?: string;
}

/**
 * Accessible disclosure toggle for the mobile navigation (Phase 04).
 * Exposes aria-expanded / aria-controls and swaps its icon with state;
 * visible only below the desktop breakpoint.
 */
export function MobileMenuButton({
  open,
  onToggle,
  controlsId = MOBILE_NAVIGATION_ID,
}: MobileMenuButtonProps) {
  return (
    <button
      id={MOBILE_MENU_BUTTON_ID}
      type="button"
      onClick={onToggle}
      aria-expanded={open}
      aria-controls={controlsId}
      aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
      className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-card/60 text-foreground-primary transition-colors duration-base ease-standard hover:border-accent/60 hover:text-accent xl:hidden"
    >
      {open ? (
        <X aria-hidden="true" className="size-5" />
      ) : (
        <Menu aria-hidden="true" className="size-5" />
      )}
    </button>
  );
}
