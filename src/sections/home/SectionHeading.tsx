import { cx } from '../../lib/utils';
import { FadeIn } from './FadeIn';

interface SectionHeadingProps {
  /** Mono technical label, e.g. "02 — Featured work". */
  eyebrow: string;
  title: string;
  description?: string;
  /** id wired to the section's aria-labelledby. */
  headingId: string;
  align?: 'left' | 'center';
}

/**
 * Consistent Home section heading pattern (Phase 05):
 * mono crimson overline, serif display title, optional lede.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  align = 'left',
}: SectionHeadingProps) {
  const centered = align === 'center';

  return (
    <FadeIn className={cx('max-w-3xl', centered && 'mx-auto text-center')}>
      <p className="font-mono text-overline text-accent uppercase">{eyebrow}</p>
      <h2 id={headingId} className="mt-4 text-h2">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-body-lg text-foreground-secondary">{description}</p>
      )}
    </FadeIn>
  );
}
