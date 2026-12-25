import { describe, expect, it } from 'vitest';

import type { Project } from '../../types';
import {
  filterProjectsByCategory,
  getProjectCategories,
} from './projectFiltering';

function makeProject(
  overrides: Partial<Project> & Pick<Project, 'id' | 'category'>,
): Project {
  return {
    slug: overrides.id,
    title: `Project ${overrides.id}`,
    summary: 'summary',
    stack: [],
    ...overrides,
  };
}

describe('getProjectCategories', () => {
  it('derives unique categories in first-seen registry order', () => {
    const projects = [
      makeProject({ id: 'a', category: 'Full-Stack Development' }),
      makeProject({ id: 'b', category: 'AI & Machine Learning' }),
      makeProject({ id: 'c', category: 'Full-Stack Development' }),
    ];

    expect(getProjectCategories(projects)).toEqual([
      'Full-Stack Development',
      'AI & Machine Learning',
    ]);
  });

  it('trims categories and ignores whitespace-only/missing ones', () => {
    const projects = [
      makeProject({ id: 'a', category: ' Systems ' }),
      makeProject({ id: 'b', category: 'Systems' }),
      makeProject({ id: 'c', category: '   ' }),
      makeProject({ id: 'd', category: undefined }),
    ];

    expect(getProjectCategories(projects)).toEqual(['Systems']);
  });

  it('returns no categories for an empty registry', () => {
    expect(getProjectCategories([])).toEqual([]);
  });
});

describe('filterProjectsByCategory', () => {
  const projects = [
    makeProject({ id: 'a', category: 'Alpha' }),
    makeProject({ id: 'b', category: 'Beta' }),
    makeProject({ id: 'c', category: ' Alpha ' }),
  ];

  it('returns every project when the filter is null ("All Projects")', () => {
    expect(filterProjectsByCategory(projects, null)).toEqual(projects);
  });

  it('matches categories after trimming', () => {
    expect(
      filterProjectsByCategory(projects, 'Alpha').map((project) => project.id),
    ).toEqual(['a', 'c']);
  });

  it('returns nothing for a category with no entries', () => {
    expect(filterProjectsByCategory(projects, 'Gamma')).toEqual([]);
  });
});
