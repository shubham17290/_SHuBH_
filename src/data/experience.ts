import type { ExperienceItem } from '../types';

/**
 * Work-experience registry — the single source of truth for the
 * Experience page timeline (rendered in registry order).
 * Only verified entries are added here; the array stays empty until
 * such entries are provided.
 */
export const experience: readonly ExperienceItem[] = [];
