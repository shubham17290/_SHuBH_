import { describe, expect, it } from 'vitest';

import { journalEntries } from './journal';
import { getVisibleJournalEntries } from '../sections/journal/journalFiltering';

describe('journal registry', () => {
  it('publishes at least three visible articles', () => {
    const visible = getVisibleJournalEntries(journalEntries);
    expect(visible.length).toBeGreaterThanOrEqual(3);
  });

  it('gives every entry a unique slug and an inline body', () => {
    const slugs = journalEntries.map((entry) => entry.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const entry of journalEntries) {
      expect(entry.body?.length ?? 0).toBeGreaterThanOrEqual(3);
    }
  });
});
