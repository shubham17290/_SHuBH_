import type { HTMLAttributes } from 'react';

import { cx } from '../../lib/utils';

export type BadgeVariant = 'accent' | 'crimson' | 'outline' | 'muted';
export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  /** Show a small status dot before the label (decorative). */
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  accent: 'border-accent/50 bg-accent/10 text-accent',
  crimson: 'border-crimson bg-crimson/25 text-foreground-primary',
  outline: 'border-line bg-transparent text-foreground-secondary',
  muted: 'border-line bg-card text-foreground-secondary',
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-1 text-[0.65rem]',
  md: 'px-3 py-1.5 text-caption',
};

/**
 * Phase 02 design-system badge primitive.
 * Technical mono overline styling; accent text is used at caption size
 * in semibold — body copy elsewhere stays on foreground tokens
 * (see contrast notes in the Phase 02 report).
 */
export function Badge({
  variant = 'outline',
  size = 'md',
  dot = false,
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-2 whitespace-nowrap rounded-full border font-mono font-semibold tracking-[0.14em] uppercase',
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...rest}
    >
      {dot && (
        <span aria-hidden="true" className="size-1.5 shrink-0 rounded-full bg-current" />
      )}
      {children}
    </span>
  );
}
