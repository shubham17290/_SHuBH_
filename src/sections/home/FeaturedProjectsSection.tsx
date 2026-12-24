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
  'group inline-flex items-center gap-2 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary';

/**
 * Home featured-projects preview (Phase 05-C).
 * Reads exclusively from the typed projects registry and shows only
 * entries flagged `featured`, in registry order (up to four — the
 * flagship set added in Phase 14). A tasteful empty state renders
 * while no featured entries exist — nothing is invented.
 */
export function FeaturedProjectsSection() {
  const featured = projects.filter((project) => project.featured).slice(0, 4);

  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="featured-projects-heading">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="02 — Featured work"
          title="Selected projects"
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
            <h3 className="mt-5 text-h3">Featured projects will appear here</h3>
            <p className="mt-3 max-w-xl text-foreground-secondary">
              This preview is wired to the portfolio&apos;s project registry
              and currently has no featured entries to show. Projects will
              be presented here as they are added — the full collection
              lives on the Projects page.
            </p>
          </Card>
        </FadeIn>
      ) : (
        <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {featured.map((project, index) => (
            <li key={project.id}>
              <FadeIn delay={index * 0.08} className="h-full">
                <Card variant="interactive" padding="lg" className="flex h-full flex-col">
                  <p className="font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
                    {[project.year, project.status].filter(Boolean).join(' · ')}
                  </p>
                  <h3 className="mt-4 text-h3">{project.title}</h3>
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
                            className={sectionLinkClassName}
                          >
                            {link.label}
                            <ArrowUpRight aria-hidden="true" className="size-4" />
                          </a>
                        ) : (
                          <Link
                            key={link.label}
                            to={link.url}
                            className={sectionLinkClassName}
                          >
                            {link.label}
                            <ArrowUpRight aria-hidden="true" className="size-4" />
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
