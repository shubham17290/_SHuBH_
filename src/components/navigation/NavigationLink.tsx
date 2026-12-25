import { ArrowUpRight, ChevronRight } from 'lucide-react';
import { NavLink } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { cx } from '../../lib/utils';
import type { NavigationItem } from '../../types';

export type NavigationLinkVariant = 'desktop' | 'mobile';

export interface NavigationLinkProps {
  item: NavigationItem;
  variant?: NavigationLinkVariant;
  /** Called when the link is activated (mobile menu closes itself). */
  onNavigate?: () => void;
  className?: string;
}

const baseStyles: Record<NavigationLinkVariant, string> = {
  desktop:
    'group relative inline-flex min-h-11 items-center px-3 py-2 text-body-sm font-medium text-foreground-secondary transition-colors duration-base ease-standard hover:text-foreground-primary',
  mobile:
    'flex min-h-11 items-center justify-between gap-3 rounded-lg px-4 py-3 font-display text-h4 text-foreground-secondary transition-colors duration-base ease-standard hover:bg-accent/10 hover:text-foreground-primary',
};

const activeStyles: Record<NavigationLinkVariant, string> = {
  desktop: 'text-foreground-primary',
  mobile: 'bg-accent/10 text-accent',
};

/**
 * A single navigation destination (Phase 04).
 * Internal items use React Router <NavLink>, which sets
 * aria-current="page" automatically on the active route; external
 * items render a plain anchor opening safely in a new tab.
 */
export function NavigationLink({
  item,
  variant = 'desktop',
  onNavigate,
  className,
}: NavigationLinkProps) {
  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noreferrer"
        onClick={onNavigate}
        className={cx(baseStyles[variant], className)}
      >
        <span>{item.label}</span>
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 opacity-70" />
      </a>
    );
  }

  return (
    <NavLink
      to={item.href}
      end={item.href === ROUTES.home}
      onClick={onNavigate}
      className={({ isActive }) =>
        cx(baseStyles[variant], isActive && activeStyles[variant], className)
      }
    >
      {({ isActive }) => (
        <>
          <span>{item.label}</span>
          {variant === 'desktop' ? (
            <span
              aria-hidden="true"
              className={cx(
                'absolute inset-x-3 -bottom-px h-px origin-left bg-accent transition-transform duration-base ease-standard',
                isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100',
              )}
            />
          ) : (
            <ChevronRight
              aria-hidden="true"
              className={cx(
                'size-5 shrink-0 transition-colors',
                isActive ? 'text-accent' : 'text-foreground-secondary/60',
              )}
            />
          )}
        </>
      )}
    </NavLink>
  );
}
