import type { HTMLAttributes, ReactNode } from 'react';

import { cx } from '../../lib/utils';

export type DividerOrientation = 'horizontal' | 'vertical';
export type DividerTone = 'line' | 'accent';

export interface DividerProps extends HTMLAttributes<HTMLHRElement> {
  orientation?: DividerOrientation;
  tone?: DividerTone;
  /** Optional centred label (horizontal only), flanked by hairlines. */
  label?: ReactNode;
}

const toneStyles: Record<DividerTone, string> = {
  line: 'from-transparent via-line to-transparent',
  accent: 'from-transparent via-accent/60 to-transparent',
};

/**
 * Phase 02 design-system divider primitive.
 * Renders a semantic <hr> (or a labelled rule); gradients fade at both
 * ends so rules feel like light on the surface rather than hard boxes.
 */
export function Divider({
  orientation = 'horizontal',
  tone = 'line',
  label,
  className,
  ...rest
}: DividerProps) {
  if (orientation === 'vertical') {
    return (
      <hr
        aria-orientation="vertical"
        className={cx(
          'h-auto w-px shrink-0 self-stretch border-0 bg-gradient-to-b',
          toneStyles[tone],
          className,
        )}
        {...rest}
      />
    );
  }

  if (label != null) {
    return (
      <div className={cx('flex items-center gap-4', className)} {...rest}>
        <span aria-hidden="true" className={cx('h-px flex-1 bg-gradient-to-r', toneStyles[tone])} />
        <span className="font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
          {label}
        </span>
        <span aria-hidden="true" className={cx('h-px flex-1 bg-gradient-to-l', toneStyles[tone])} />
      </div>
    );
  }

  return (
    <hr
      className={cx('h-px w-full border-0 bg-gradient-to-r', toneStyles[tone], className)}
      {...rest}
    />
  );
}
