import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { formatFullDate } from '../../lib/dates';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import type { JournalEntry } from '../../types';

interface JournalEntryCardProps {
  entry: JournalEntry;
}

const linkClassName =
  'inline-flex items-center gap-1.5 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary';

/**
 * Single journal entry presentation (Phase 09-B).
 * Renders only fields actually present on the registry entry —
 * reading time, updated date, tags, and article link are omitted
 * rather than invented when absent. External URLs open in a new tab
 * with a descriptive label; internal routes use the router.
 */
export function JournalEntryCard({ entry }: JournalEntryCardProps) {
  const tags = entry.tags.map((tag) => tag.trim()).filter(Boolean);
  const isExternal = entry.url?.startsWith('http') ?? false;

  return (
    <Card variant="interactive" padding="lg" className="flex h-full flex-col">
      <p className="font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
        <time dateTime={entry.publishedAt}>{formatFullDate(entry.publishedAt)}</time>
        {entry.readingTimeMinutes ? ` · ${entry.readingTimeMinutes} min read` : null}
      </p>

      <h3 className="mt-3 text-h3">{entry.title}</h3>
      <p className="mt-3 text-foreground-secondary">{entry.excerpt}</p>

      {entry.updatedAt && (
        <p className="mt-3 text-body-sm text-foreground-secondary">
          Updated{' '}
          <time dateTime={entry.updatedAt}>{formatFullDate(entry.updatedAt)}</time>
        </p>
      )}

      {tags.length > 0 && (
        <ul
          className="mt-5 flex flex-wrap gap-2"
          aria-label={`${entry.title} tags`}
        >
          {tags.map((tag) => (
            <li key={tag}>
              <Badge variant="muted" size="sm">
                {tag}
              </Badge>
            </li>
          ))}
        </ul>
      )}

      {entry.url && (
        <p className="mt-auto pt-7">
          {isExternal ? (
            <a
              href={entry.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`Read "${entry.title}" (opens in new tab)`}
              className={linkClassName}
            >
              Read article
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          ) : (
            <Link
              to={entry.url}
              aria-label={`Read "${entry.title}"`}
              className={linkClassName}
            >
              Read article
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </Link>
          )}
        </p>
      )}
    </Card>
  );
}
