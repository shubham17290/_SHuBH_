import { useState } from 'react';
import { NotebookPen } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { getButtonClassName } from '../../components/ui/buttonStyles';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { journalEntries } from '../../data/journal';
import { Section } from '../../components/layout/Section';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';
import { JournalEntryCard } from './JournalEntryCard';
import {
  filterJournalEntriesByTag,
  getJournalTags,
  getVisibleJournalEntries,
  type JournalTagFilter,
} from './journalFiltering';

/**
 * Journal explorer (Phase 09-C).
 * Renders published registry entries as an editorial card grid with
 * lightweight tag filtering derived from the data itself (mirrors
 * the Projects explorer pattern). With an empty registry a designed
 * empty state replaces the grid — no articles, dates, or links are
 * invented.
 */
export function JournalExplorerSection() {
  const [activeTag, setActiveTag] = useState<JournalTagFilter>(null);

  const visible = getVisibleJournalEntries(journalEntries);
  const tags = getJournalTags(journalEntries);
  const shown = filterJournalEntriesByTag(journalEntries, activeTag);

  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="xl"
      aria-labelledby="journal-entries-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="01 — Entries"
          title="Journal entries"
          headingId="journal-entries-heading"
          description="Published notes, newest first. Filter by topic to narrow the list."
        />
      </FadeIn>

      {visible.length === 0 ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <NotebookPen aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">Notes are on their way</h3>
            <p className="mt-3 max-w-2xl text-foreground-secondary">
              This is where engineering notes — lessons from building,
              trade-offs worth remembering, techniques that held up —
              will be published. Until then, the projects themselves
              tell the story.
            </p>
            <p className="mt-6">
              <Link to={ROUTES.projects} className={getButtonClassName('primary', 'md')}>
                Explore the projects
              </Link>
            </p>
          </Card>
        </FadeIn>
      ) : (
        <>
          {tags.length > 0 && (
            <FadeIn delay={0.1} className="mt-10">
              <div
                className="flex flex-wrap items-center gap-2.5"
                role="group"
                aria-label="Filter journal entries by topic"
              >
                <Button
                  type="button"
                  size="sm"
                  variant={activeTag === null ? 'primary' : 'outline'}
                  aria-pressed={activeTag === null}
                  onClick={() => setActiveTag(null)}
                >
                  All topics
                </Button>
                {tags.map((tag) => (
                  <Button
                    key={tag}
                    type="button"
                    size="sm"
                    variant={activeTag === tag ? 'primary' : 'outline'}
                    aria-pressed={activeTag === tag}
                    onClick={() => setActiveTag(tag)}
                  >
                    {tag} (
                    {
                      visible.filter((entry) =>
                        entry.tags.some((entryTag) => entryTag.trim() === tag),
                      ).length
                    }
                    )
                  </Button>
                ))}
              </div>
              <p aria-live="polite" className="mt-4 text-body-sm text-foreground-secondary">
                Showing {shown.length} of {visible.length}{' '}
                {visible.length === 1 ? 'entry' : 'entries'}
                {activeTag ? ` in "${activeTag}"` : ''}.
              </p>
            </FadeIn>
          )}

          {shown.length === 0 ? (
            <FadeIn delay={0.1} className="mt-12">
              <Card variant="outline" padding="lg" className="border-dashed">
                <h3 className="text-h3">No entries under this topic</h3>
                <p className="mt-3 max-w-2xl text-foreground-secondary">
                  No published entries are tagged &ldquo;{activeTag}&rdquo;{''}
                  right now.
                </p>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  className="mt-6"
                  onClick={() => setActiveTag(null)}
                >
                  Show all topics
                </Button>
              </Card>
            </FadeIn>
          ) : (
            <FadeIn delay={0.1} className="mt-12">
              <ul className="grid gap-6 md:grid-cols-2">
                {shown.map((entry) => (
                  <li key={entry.id}>
                    <JournalEntryCard entry={entry} />
                  </li>
                ))}
              </ul>
            </FadeIn>
          )}
        </>
      )}
    </Section>
  );
}
