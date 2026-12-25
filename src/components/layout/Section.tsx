import type { HTMLAttributes } from 'react';

import { cx } from '../../lib/utils';
import { Container, type ContainerSize } from './Container';

export type SectionVariant = 'default' | 'secondary' | 'ambient';
export type SectionSpacing = 'none' | 'sm' | 'md' | 'lg';

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: SectionVariant;
  spacing?: SectionSpacing;
  /** Wrap children in <Container> (default). Set false for custom layouts. */
  contained?: boolean;
  /** Container measure used when `contained` is true. */
  containerSize?: ContainerSize;
}

const variantStyles: Record<SectionVariant, string> = {
  default: '',
  // Hairline edges separate the near-black secondary surface from the
  // primary background, which colour alone cannot do at these values.
  secondary: 'border-y border-line/60 bg-background-secondary',
  ambient: 'bg-ambient',
};

const spacingStyles: Record<SectionSpacing, string> = {
  none: '',
  sm: 'py-section-sm',
  md: 'py-section-md',
  lg: 'py-section-lg',
};

/**
 * Phase 02 layout primitive: a <section> with tokenised vertical rhythm
 * and optional centred container, so page sections in later phases only
 * supply content — never ad-hoc padding or max-widths.
 */
export function Section({
  variant = 'default',
  spacing = 'md',
  contained = true,
  containerSize = 'xl',
  className,
  children,
  ...rest
}: SectionProps) {
  return (
    <section
      className={cx(variantStyles[variant], spacingStyles[spacing], className)}
      {...rest}
    >
      {contained ? <Container size={containerSize}>{children}</Container> : children}
    </section>
  );
}
