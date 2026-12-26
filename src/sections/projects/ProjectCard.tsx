import { useId, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import type { Project, ProjectLink } from '../../types';

interface ProjectCardProps {
  project: Project;
}

const linkClassName =
  'inline-flex min-h-11 items-center gap-1.5 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary hover:underline hover:underline-offset-4';

function CaseStudyGroup({
  title,
  items,
}: {
  title: string;
  items: readonly string[];
}) {
  if (items.length === 0) {
    return null;
  }
  return (
    <div>
      <h4 className="font-mono text-overline text-foreground-secondary uppercase">{title}</h4>
      <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-body-sm text-foreground-secondary">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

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
  const [caseStudyOpen, setCaseStudyOpen] = useState(false);
  const caseStudyId = useId();
  const category = project.category?.trim();
  const status = formatStatus(project.status);
  const meta = [category, project.year, status].filter(Boolean).join(' · ');
  const primaryLink = project.links?.[0];
  const primaryLinkIsExternal = primaryLink?.url.startsWith('http') ?? false;
  // Link-less projects must not look clickable: no hover lift and no
  // pointer affordance (the title stays plain text).
  const hasDestination = Boolean(primaryLink);

  return (
    <Card
      variant={hasDestination ? 'interactive' : 'default'}
      padding="lg"
      className="flex h-full flex-col"
    >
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

      <h3 className="mt-3 break-words text-h4">
        {primaryLink ? (
          primaryLinkIsExternal ? (
            <a
              href={primaryLink.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} — ${primaryLink.label} (opens in new tab)`}
              className="transition-colors duration-base ease-standard hover:text-accent hover:underline hover:underline-offset-4"
            >
              {project.title}
            </a>
          ) : (
            <Link
              to={primaryLink.url}
              aria-label={`${project.title} — ${primaryLink.label}`}
              className="transition-colors duration-base ease-standard hover:text-accent hover:underline hover:underline-offset-4"
            >
              {project.title}
            </Link>
          )
        ) : (
          project.title
        )}
      </h3>
      <p className="mt-3 break-words text-foreground-secondary">{project.summary}</p>
      {project.description && (
        <p className="mt-3 line-clamp-3 text-body-sm text-foreground-secondary">
          {project.description}
        </p>
      )}

      {project.caseStudy && (
        <div className="mt-2">
          <button
            type="button"
            aria-expanded={caseStudyOpen}
            aria-controls={caseStudyId}
            onClick={() => setCaseStudyOpen((value) => !value)}
            className={linkClassName}
          >
            {caseStudyOpen ? 'Hide case study' : 'Read case study'}
            <ChevronDown
              aria-hidden="true"
              className={`transition-transform duration-base ease-standard ${
                caseStudyOpen ? 'rotate-180' : ''
              }`}
            />
          </button>
          {caseStudyOpen && (
            <div id={caseStudyId} className="space-y-5 border-t border-line/60 pt-5">
              <div>
                <h4 className="font-mono text-overline text-foreground-secondary uppercase">
                  The problem
                </h4>
                <p className="mt-2.5 text-body-sm text-foreground-secondary">
                  {project.caseStudy.problem}
                </p>
              </div>
              <CaseStudyGroup title="Architecture" items={project.caseStudy.architecture} />
              <CaseStudyGroup title="Challenges" items={project.caseStudy.challenges} />
              <CaseStudyGroup title="Learnings" items={project.caseStudy.learnings} />
            </div>
          )}
        </div>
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
