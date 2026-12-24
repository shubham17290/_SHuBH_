import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import type { Project, ProjectLink } from '../../types';

interface ProjectCardProps {
  project: Project;
}

const linkClassName =
  'inline-flex items-center gap-1.5 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary';

function formatStatus(status: Project['status']): string | undefined {
  if (!status) {
    return undefined;
  }
  const words = status.replace('-', ' ');
  return words.charAt(0).toUpperCase() + words.slice(1);
}

function ProjectLinkAnchor({ project, link }: { project: Project; link: ProjectLink }) {
  const isExternal = link.url.startsWith('http');
  const label = `${link.label} for ${project.title}${isExternal ? ' (opens in new tab)' : ''}`;

  if (isExternal) {
    return (
      <a
        href={link.url}
        target="_blank"
        rel="noreferrer"
        aria-label={label}
        className={linkClassName}
      >
        {link.label}
        <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
      </a>
    );
  }

  return (
    <Link to={link.url} aria-label={label} className={linkClassName}>
      {link.label}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
    </Link>
  );
}

/**
 * Single project presentation (Phase 07-C).
 * Renders only fields actually present on the registry entry —
 * category, year, status, image, stack, and links are all optional
 * and omitted rather than invented when absent.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const category = project.category?.trim();
  const status = formatStatus(project.status);
  const meta = [category, project.year, status].filter(Boolean).join(' · ');

  return (
    <Card variant="interactive" padding="lg" className="flex h-full flex-col">
      {project.image && (
        <img
          src={project.image}
          alt={`${project.title} project preview`}
          className="mb-6 aspect-video w-full rounded-md border border-line object-cover"
          loading="lazy"
        />
      )}

      {meta && (
        <p className="font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
          {meta}
        </p>
      )}

      <h3 className="mt-3 text-h3">{project.title}</h3>
      <p className="mt-3 text-foreground-secondary">{project.summary}</p>
      {project.description && (
        <p className="mt-3 text-body-sm text-foreground-secondary">
          {project.description}
        </p>
      )}

      {project.stack.length > 0 && (
        <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
          {project.stack.map((tech) => (
            <li key={tech}>
              <Badge variant="muted" size="sm">
                {tech}
              </Badge>
            </li>
          ))}
        </ul>
      )}

      {project.links && project.links.length > 0 && (
        <p className="mt-7 flex flex-wrap gap-x-5 gap-y-2 border-t border-line/60 pt-5">
          {project.links.map((link) => (
            <ProjectLinkAnchor key={`${link.label}-${link.url}`} project={project} link={link} />
          ))}
        </p>
      )}
    </Card>
  );
}
