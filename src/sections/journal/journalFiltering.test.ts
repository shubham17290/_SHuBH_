import { describe, expect, it } from 'vitest';

import type { JournalEntry } from '../../types';
import {
  filterJournalEntriesByTag,
  getJournalTags,
  getVisibleJournalEntries,
} from './journalFiltering';

function makeEntry(
  overrides: Partial<JournalEntry> & Pick<JournalEntry, 'id' | 'tags'>,
): JournalEntry {
  return {
    slug: overrides.id,
    title: `Entry ${overrides.id}`,
    excerpt: 'excerpt',
    publishedAt: '2025-03-12',
    ...overrides,
  };
}

describe('getVisibleJournalEntries', () => {
  it('excludes drafts and keeps published entries and absent status', () => {
    const entries = [
      makeEntry({ id: 'a', tags: [], status: 'published' }),
      makeEntry({ id: 'b', tags: [], status: 'draft' }),
      makeEntry({ id: 'c', tags: [] }), // absent status means published
    ];

    expect(getVisibleJournalEntries(entries).map((entry) => entry.id)).toEqual([
      'a',
      'c',
    ]);
  });
});

describe('getJournalTags', () => {
  it('derives unique trimmed tags from visible entries in first-seen order', () => {
    const entries = [
      makeEntry({ id: 'a', tags: [' Testing ', 'Patterns'] }),
      makeEntry({ id: 'b', tags: ['Patterns'] }),
    ];

    expect(getJournalTags(entries)).toEqual(['Testing', 'Patterns']);
  });

  it('is case-sensitive: differently-cased tags stay separate filter options', () => {
    const entries = [
      makeEntry({ id: 'a', tags: ['Patterns'] }),
      makeEntry({ id: 'b', tags: ['patterns'] }),
    ];

    // Registry authoring concern: casing is data, not something the UI
    // silently merges away.
    expect(getJournalTags(entries)).toEqual(['Patterns', 'patterns']);
  });

  it('never derives tags from drafts', () => {
    const entries = [
      makeEntry({ id: 'a', tags: ['Published topic'] }),
      makeEntry({ id: 'b', tags: ['Secret draft topic'], status: 'draft' }),
    ];

    expect(getJournalTags(entries)).toEqual(['Published topic']);
  });

  it('returns no tags for an empty registry', () => {
    expect(getJournalTags([])).toEqual([]);
  });
});

describe('filterJournalEntriesByTag', () => {
  const entries = [
    makeEntry({ id: 'a', tags: ['Testing'] }),
    makeEntry({ id: 'b', tags: ['Patterns', ' Testing '] }),
    makeEntry({ id: 'c', tags: [], status: 'draft' }),
  ];

  it('returns visible entries only when the filter is null ("All topics")', () => {
    expect(
      filterJournalEntriesByTag(entries, null).map((entry) => entry.id),
    ).toEqual(['a', 'b']);
  });

  it('matches tags after trimming and keeps registry order', () => {
    expect(
      filterJournalEntriesByTag(entries, 'Testing').map((entry) => entry.id),
    ).toEqual(['a', 'b']);
  });

  it('returns nothing for a tag with no published entries', () => {
    expect(filterJournalEntriesByTag(entries, 'Missing')).toEqual([]);
  });
});
