import { cx } from '../../lib/utils';

export type ButtonVariant = 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

const variantStyles: Record<ButtonVariant, string> = {
  // Deep crimson fill; primary text on crimson measures 11.69:1. The
  // accent edge keeps the button boundary perceivable against the page
  // background (crimson fill alone is only ~1.6:1 against it).
  primary:
    'border border-accent/80 bg-crimson text-foreground-primary hover:border-accent hover:bg-accent hover:text-background',
  // Accent fill with dark text (4.96:1) — never light text on accent.
  accent:
    'border border-transparent bg-accent text-background hover:bg-foreground-primary',
  secondary:
    'border border-line bg-card text-foreground-primary shadow-card hover:border-accent/60 hover:text-accent',
  outline:
    'border border-line bg-transparent text-foreground-primary hover:border-accent hover:text-accent',
  ghost:
    'border border-transparent bg-transparent text-foreground-secondary hover:bg-card hover:text-foreground-primary',
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: 'min-h-11 px-4 text-sm',
  md: 'min-h-11 px-6 text-base',
  lg: 'min-h-[3.25rem] px-8 text-base',
};

const baseStyles =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-base ease-standard select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0';

/**
 * Class composer behind <Button>, shared so a router link (e.g. the
 * navbar Contact CTA) can carry identical button styling without
 * duplicating variant strings or nesting a <button> inside <a>.
 */
export const getButtonClassName = (
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  className?: string,
): string => cx(baseStyles, variantStyles[variant], sizeStyles[size], className);
