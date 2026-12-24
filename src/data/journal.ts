import type { JournalEntry } from '../types';

/**
 * Engineering journal registry — the single source of truth for the
 * Journal page (rendered in registry order; drafts are not shown).
 * Only verified entries are added here; the array stays empty until
 * such entries are provided.
 */
export const journalEntries: readonly JournalEntry[] = [];
