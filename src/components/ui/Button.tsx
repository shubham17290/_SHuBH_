import { forwardRef, type ButtonHTMLAttributes } from 'react';

import { cx } from '../../lib/utils';
import {
  getButtonClassName,
  type ButtonSize,
  type ButtonVariant,
} from './buttonStyles';

export type { ButtonSize, ButtonVariant } from './buttonStyles';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Stretch to the width of the parent container. */
  fullWidth?: boolean;
}

/**
 * Phase 02 design-system button primitive.
 * Minimum height keeps every size at or above a 40px touch target
 * (md/lg meet the 44px guideline). Icons placed as children inherit
 * a consistent 16px box via the `[&_svg]` rule in buttonStyles.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      fullWidth = false,
      type = 'button',
      className,
      children,
      ...rest
    },
    ref,
  ) => (
    <button
      ref={ref}
      type={type}
      className={cx(
        getButtonClassName(variant, size, className),
        fullWidth && 'w-full',
      )}
      {...rest}
    >
      {children}
    </button>
  ),
);

Button.displayName = 'Button';
