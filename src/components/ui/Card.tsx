import type { HTMLAttributes } from 'react';

import { cx } from '../../lib/utils';

export type CardVariant = 'default' | 'elevated' | 'outline' | 'interactive';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
}

const variantStyles: Record<CardVariant, string> = {
  default: 'border border-line bg-card shadow-card',
  elevated: 'border border-line bg-card shadow-elevated',
  outline: 'border border-line bg-transparent',
  // Lift is motion-safe: disabled entirely under prefers-reduced-motion
  // (the global reduced-motion rule also collapses the transition).
  interactive:
    'border border-line bg-card shadow-card transition-all duration-base ease-out motion-safe:hover:-translate-y-1 hover:border-accent/60 hover:shadow-elevated',
};

const paddingStyles: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4 sm:p-5',
  md: 'p-5 sm:p-6 lg:p-7',
  lg: 'p-6 sm:p-8 lg:p-10',
};

/**
 * Phase 02 design-system card primitive.
 * Signature surface treatment: card token fill, hairline border and a
 * whisper of top sheen via `bg-card-sheen` when `default`/`elevated`
 * are not enough — variants keep that choice explicit per use site.
 */
export function Card({
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cx(
        'rounded-xl',
        variant === 'default' || variant === 'elevated'
          ? 'bg-card-sheen'
          : '',
        variantStyles[variant],
        paddingStyles[padding],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
