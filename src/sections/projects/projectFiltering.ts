import type { Project } from '../../types';

/** `null` means "All Projects" — every registry entry is shown. */
export type ProjectCategoryFilter = string | null;

/**
 * Unique, non-empty category labels in first-seen registry order.
 * Categories are derived from the data itself (never hardcoded), so
 * the filter list cannot drift from the projects it filters.
 */
export function getProjectCategories(
  projects: readonly Project[],
): readonly string[] {
  const categories: string[] = [];
  const seen = new Set<string>();

  for (const project of projects) {
    const category = project.category?.trim();
    if (category && !seen.has(category)) {
      seen.add(category);
      categories.push(category);
    }
  }

  return categories;
}

/** Pure category filter used by the Projects explorer (unit-verifiable). */
export function filterProjectsByCategory(
  projects: readonly Project[],
  category: ProjectCategoryFilter,
): readonly Project[] {
  if (category === null) {
    return projects;
  }
  return projects.filter((project) => project.category?.trim() === category);
}
