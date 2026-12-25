import { ArrowUpRight, Github, FolderGit2 } from 'lucide-react';

import { githubProfile } from '../../data/github';
import { projects } from '../../data/projects';
import { Section } from '../../components/layout/Section';
import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { getButtonClassName } from '../../components/ui/buttonStyles';
import { FadeIn } from '../home/FadeIn';
import { getGithubRepositories } from './repositoryShowcase';

const repositoryLinkClassName =
  'inline-flex min-h-11 items-center gap-1.5 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary hover:underline hover:underline-offset-4';

/**
 * Repository showcase (Phase 09-B/D).
 * Lists registry projects that carry a verified github.com link —
 * name, description, stack, and repository link — without
 * duplicating the full Projects page. With no such projects, a
 * polished empty state links to the verified profile instead. No
 * stars, followers, counts, or activity are shown anywhere here.
 */
export function RepositoryShowcaseSection() {
  const repositories = getGithubRepositories(projects);

  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="lg"
      aria-labelledby="github-repositories-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="01 — Repositories"
          title="Repository showcase"
          headingId="github-repositories-heading"
          description="Projects from the registry that are published on GitHub, each linking to its repository. Everything else lives on the profile linked above."
        />
      </FadeIn>

      {repositories.length === 0 ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <FolderGit2 aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">No repositories showcased yet</h3>
            <p className="mt-3 max-w-2xl text-foreground-secondary">
              Projects with verified GitHub repository links will be
              showcased here as they are added to the project registry.
              In the meantime, the full collection is on the verified
              profile:
            </p>
            <p className="mt-6">
              <a
                href={githubProfile.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`View the GitHub profile of ${githubProfile.username} (opens in new tab)`}
                className={`${getButtonClassName('outline', 'md')} w-full sm:w-auto`}
              >
                <Github aria-hidden="true" className="size-4" />
                <span className="truncate">github.com/{githubProfile.username}</span>
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </a>
            </p>
          </Card>
        </FadeIn>
      ) : (
        <FadeIn delay={0.1} className="mt-12">
          <ul className="space-y-6">
            {repositories.map(({ project, repositoryUrl }) => (
              <li key={project.id}>
                <Card variant="interactive" padding="lg">
                  <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                    <div className="max-w-2xl">
                      <p className="font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
                        {[project.category, project.status?.replace('-', ' ')]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                      <h3 className="mt-3 text-h3">{project.title}</h3>
                      <p className="mt-3 text-foreground-secondary">{project.summary}</p>
                      {project.stack.length > 0 && (
                        <ul
                          className="mt-5 flex flex-wrap gap-2"
                          aria-label={`${project.title} technologies`}
                        >
                          {project.stack.map((tech) => (
                            <li key={tech}>
                              <Badge variant="muted" size="sm">
                                {tech}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                    <div className="flex shrink-0 flex-col gap-1 sm:items-end">
                      <a
                        href={repositoryUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View the ${project.title} repository on GitHub (opens in new tab)`}
                        className={repositoryLinkClassName}
                      >
                        <Github aria-hidden="true" className="size-4" />
                        View repository
                        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                      </a>
                      {(project.links ?? [])
                        .filter((link) => link.url !== repositoryUrl)
                        .map((link) => (
                          <a
                            key={`${link.label}-${link.url}`}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${link.label} for ${project.title} (opens in new tab)`}
                            className={repositoryLinkClassName}
                          >
                            {link.label}
                            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                          </a>
                        ))}
                    </div>
                  </div>
                </Card>
              </li>
            ))}
          </ul>
        </FadeIn>
      )}
    </Section>
  );
}
