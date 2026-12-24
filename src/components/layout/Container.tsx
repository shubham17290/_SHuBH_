import type { HTMLAttributes } from 'react';

import { cx } from '../../lib/utils';

export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: ContainerSize;
}

const sizeStyles: Record<ContainerSize, string> = {
  sm: 'max-w-container-sm',
  md: 'max-w-container-md',
  lg: 'max-w-container-lg',
  xl: 'max-w-container-xl',
  '2xl': 'max-w-container-2xl',
  full: 'max-w-none',
};

/**
 * Phase 02 layout primitive: centred measure with fluid inline padding
 * (`px-container-x` = clamp(1.25rem, 4vw, 2.5rem) from tokens.css), so
 * gutters scale once here instead of per section.
 */
export function Container({
  size = 'xl',
  className,
  children,
  ...rest
}: ContainerProps) {
  return (
    <div
      className={cx(
        'mx-auto w-full px-container-x',
        sizeStyles[size],
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
