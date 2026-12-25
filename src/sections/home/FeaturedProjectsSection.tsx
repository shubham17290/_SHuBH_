import { ArrowRight, ArrowUpRight, FolderOpen } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { projects } from '../../data/projects';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';

const sectionLinkClassName =
  'group inline-flex min-h-11 items-center gap-2 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary hover:underline hover:underline-offset-4';

/**
 * Home featured-projects preview (Phase 05-C).
 * Reads exclusively from the typed projects registry and shows only
 * entries flagged `featured`, in registry order (up to four — the
 * flagship set added in Phase 14). A tasteful empty state renders
 * while no featured entries exist — nothing is invented.
 */
export function FeaturedProjectsSection() {
  // Show the strongest proof first: projects with a live demo, then
  // completed work, then any other linked project — registry order
  // breaks ties. (Previously the first four registry entries won,
  // which happened to be four in-progress projects with no links.)
  const featured = projects
    .filter((project) => project.featured)
    .map((project, index) => ({ project, index }))
    .sort((a, b) => {
      const rank = (entry: (typeof a)) => {
        const links = entry.project.links ?? [];
        const hasLiveDemo = links.some((link) => /live/i.test(link.label));
        const hasLinks = links.length > 0;
        const isCompleted = entry.project.status === 'completed';
        return (hasLiveDemo ? 0 : hasLinks ? 1 : 2) * 10 + (isCompleted ? 0 : 1);
      };
      return rank(a) - rank(b) || a.index - b.index;
    })
    .slice(0, 4)
    .map((entry) => entry.project);

  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="featured-projects-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="02 — Featured work"
          title="Selected Projects"
          headingId="featured-projects-heading"
        />
        <FadeIn delay={0.1}>
          <Link to={ROUTES.projects} className={sectionLinkClassName}>
            View all projects
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-base ease-standard motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
        </FadeIn>
      </div>

      {featured.length === 0 ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <FolderOpen aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">Work in progress</h3>
            <p className="mt-3 max-w-xl text-foreground-secondary">
              Featured projects will appear here as they are completed.
              In the meantime, the full collection — with stacks, source
              code and live demos — lives on the Projects page.
            </p>
          </Card>
        </FadeIn>
      ) : (
        <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((project, index) => (
            <li key={project.id}>
              <FadeIn delay={index * 0.08} className="h-full">
                <Card variant="interactive" padding="md" className="flex h-full flex-col">
                  <p className="font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
                    {[project.year, project.status].filter(Boolean).join(' · ')}
                  </p>
                  <h3 className="mt-4 text-h4">{project.title}</h3>
                  <p className="mt-3 flex-1 text-foreground-secondary">{project.summary}</p>
                  {project.stack.length > 0 && (
                    <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                      {project.stack.slice(0, 4).map((tech) => (
                        <li key={tech}>
                          <Badge variant="muted" size="sm">
                            {tech}
                          </Badge>
                        </li>
                      ))}
                      {project.stack.length > 4 && (
                        <li>
                          <Badge variant="outline" size="sm">
                            +{project.stack.length - 4} more
                          </Badge>
                        </li>
                      )}
                    </ul>
                  )}
                  {project.links && project.links.length > 0 && (
                    <p className="mt-6 flex flex-wrap gap-4">
                      {project.links.map((link) =>
                        link.url.startsWith('http') ? (
                          <a
                            key={link.label}
                            href={link.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${link.label} for ${project.title} (opens in new tab)`}
                            className={sectionLinkClassName}
                          >
                            {link.label}
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                          </a>
                        ) : (
                          <Link
                            key={link.label}
                            to={link.url}
                            aria-label={`${link.label} for ${project.title}`}
                            className={sectionLinkClassName}
                          >
                            {link.label}
                          </Link>
                        ),
                      )}
                    </p>
                  )}
                </Card>
              </FadeIn>
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
