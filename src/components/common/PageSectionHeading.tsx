import { cx } from '../../lib/utils';

interface PageSectionHeadingProps {
  /** Mono technical label, e.g. "02 — Mindset". */
  eyebrow: string;
  title: string;
  description?: string;
  /** id wired to the section's aria-labelledby. */
  headingId: string;
  align?: 'left' | 'center';
}

/**
 * Shared heading pattern for content pages (Phase 06): mono crimson
 * overline, serif display title, optional lede. Home keeps its own
 * animated variant in sections/home to avoid touching shipped Phase 05
 * code; both follow the same tokens and hierarchy.
 */
export function PageSectionHeading({
  eyebrow,
  title,
  description,
  headingId,
  align = 'left',
}: PageSectionHeadingProps) {
  const centered = align === 'center';

  return (
    <div className={cx('max-w-3xl', centered && 'mx-auto text-center')}>
      <p className="font-mono text-overline text-accent uppercase">{eyebrow}</p>
      <h2 id={headingId} className="mt-4 text-h2">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-body-lg text-foreground-secondary">{description}</p>
      )}
    </div>
  );
}
