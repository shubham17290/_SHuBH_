import type { Project } from '../../types';

export interface GithubRepository {
  project: Project;
  repositoryUrl: string;
}

function isGithubUrl(value: string): boolean {
  try {
    return new URL(value).hostname === 'github.com';
  } catch {
    return false;
  }
}

/**
 * Projects with a verified github.com repository link, in registry
 * order. A link whose label mentions GitHub/repository is preferred
 * when a project carries several links; otherwise the first
 * github.com link wins. Derivation is from the project registry
 * only — no repositories are invented or fetched (Phase 09-B).
 */
export function getGithubRepositories(
  projects: readonly Project[],
): readonly GithubRepository[] {
  const repositories: GithubRepository[] = [];

  for (const project of projects) {
    const links = project.links ?? [];
    const labelled = links.find(
      (link) =>
        isGithubUrl(link.url) && /git|repo/i.test(link.label),
    );
    const repositoryUrl = labelled?.url ?? links.find((link) => isGithubUrl(link.url))?.url;

    if (repositoryUrl) {
      repositories.push({ project, repositoryUrl });
    }
  }

  return repositories;
}
