import { describe, expect, it } from 'vitest';

import type { Project, ProjectLink } from '../../types';
import { getGithubRepositories } from './repositoryShowcase';

function makeProject(id: string, links?: readonly ProjectLink[]): Project {
  return {
    id,
    slug: id,
    title: `Project ${id}`,
    summary: 'summary',
    stack: [],
    ...(links ? { links } : {}),
  };
}

describe('getGithubRepositories', () => {
  it('prefers a GitHub/repository-labelled link over other github.com links', () => {
    const project = makeProject('a', [
      { label: 'Docs', url: 'https://github.com/me/unlabelled' },
      { label: 'GitHub', url: 'https://github.com/me/labelled' },
    ]);

    expect(getGithubRepositories([project])).toEqual([
      { project, repositoryUrl: 'https://github.com/me/labelled' },
    ]);
  });

  it('accepts a "Repository" label too', () => {
    const project = makeProject('a', [
      { label: 'Repository', url: 'https://github.com/me/repo' },
    ]);

    expect(getGithubRepositories([project])[0]?.repositoryUrl).toBe(
      'https://github.com/me/repo',
    );
  });

  it('falls back to the first github.com link when no label matches', () => {
    const project = makeProject('a', [
      { label: 'Live demo', url: 'https://github.com/me/demo-hosted' },
      { label: 'Walkthrough', url: 'https://github.com/me/second' },
    ]);

    expect(getGithubRepositories([project])[0]?.repositoryUrl).toBe(
      'https://github.com/me/demo-hosted',
    );
  });

  it('ignores links hosted outside github.com', () => {
    const project = makeProject('a', [
      { label: 'GitHub', url: 'https://gitlab.com/me/repo' },
    ]);

    expect(getGithubRepositories([project])).toEqual([]);
  });

  it('ignores malformed URLs instead of throwing', () => {
    const project = makeProject('a', [
      { label: 'GitHub', url: 'not a url at all' },
    ]);

    expect(getGithubRepositories([project])).toEqual([]);
  });

  it('excludes projects without links and keeps registry order', () => {
    const projects = [
      makeProject('linked-first', [
        { label: 'GitHub', url: 'https://github.com/me/first' },
      ]),
      makeProject('no-links'),
      makeProject('linked-last', [
        { label: 'Live demo', url: 'https://example.com/demo' },
        { label: 'GitHub', url: 'https://github.com/me/last' },
      ]),
    ];

    expect(getGithubRepositories(projects).map((repo) => repo.project.id)).toEqual([
      'linked-first',
      'linked-last',
    ]);
    expect(getGithubRepositories(projects)[1]?.repositoryUrl).toBe(
      'https://github.com/me/last',
    );
  });
});
