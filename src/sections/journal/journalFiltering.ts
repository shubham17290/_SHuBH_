import type { JournalEntry } from '../../types';

/** `null` means "All entries" — every visible registry entry is shown. */
export type JournalTagFilter = string | null;

/**
 * Entries the journal may display: drafts are excluded; an absent
 * status means published. Registry order is preserved.
 */
export function getVisibleJournalEntries(
  entries: readonly JournalEntry[],
): readonly JournalEntry[] {
  return entries.filter((entry) => entry.status !== 'draft');
}

/**
 * Unique, non-empty tag labels in first-seen registry order, derived
 * from the visible entries themselves (never hardcoded), so the
 * filter list cannot drift from the entries it filters.
 */
export function getJournalTags(
  entries: readonly JournalEntry[],
): readonly string[] {
  const tags: string[] = [];
  const seen = new Set<string>();

  for (const entry of getVisibleJournalEntries(entries)) {
    for (const rawTag of entry.tags) {
      const tag = rawTag.trim();
      if (tag && !seen.has(tag)) {
        seen.add(tag);
        tags.push(tag);
      }
    }
  }

  return tags;
}

/** Pure tag filter used by the journal explorer (unit-verifiable). */
export function filterJournalEntriesByTag(
  entries: readonly JournalEntry[],
  tag: JournalTagFilter,
): readonly JournalEntry[] {
  const visible = getVisibleJournalEntries(entries);
  if (tag === null) {
    return visible;
  }
  return visible.filter((entry) =>
    entry.tags.some((entryTag) => entryTag.trim() === tag),
  );
}
