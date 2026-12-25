import { ArrowUpRight, Check, Download, Printer } from 'lucide-react';
import { MotionConfig } from 'framer-motion';

import { contactMethods } from '../data/contact';
import { education } from '../data/education';
import { experience } from '../data/experience';
import { githubProfile } from '../data/github';
import { projects } from '../data/projects';
import { resumeDownload } from '../data/resume';
import { skillCategories, skills } from '../data/skills';
import { FadeIn } from '../sections/home/FadeIn';
import { Section } from '../components/layout/Section';
import { Badge } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { getButtonClassName } from '../components/ui/buttonStyles';
import { formatDateRange } from '../lib/dates';

/**
 * Printable résumé (derived entirely from the typed registries —
 * skills, projects, education, contact — so it can never drift from
 * the rest of the site). No employers, dates or metrics are asserted
 * beyond what those registries contain.
 */
export function ResumePage() {
  const email = contactMethods.find((method) => method.kind === 'email');
  const groups = skillCategories
    .map((category) => ({
      category,
      items: skills.filter((skill) => skill.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <MotionConfig reducedMotion="user">
      <Section spacing="lg" containerSize="lg" aria-labelledby="resume-title">
        <FadeIn className="max-w-3xl">
          <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
            Résumé
          </p>
          <h1 id="resume-title" className="mt-6 text-display">
            Shubham <span className="ds-text-accent-gradient">Maurya</span>
          </h1>
          <p className="mt-5 text-body-lg text-foreground-secondary">
            Software Engineer · Developer — B.Tech, Computer Science &amp; Engineering.
            I build thoughtful software for the web: clean interfaces, maintainable
            systems, honest software.
          </p>
          <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-body-sm">
            {email && (
              <a
                href={email.href}
                className="inline-flex min-h-11 items-center font-semibold text-accent hover:underline hover:underline-offset-4"
              >
                {email.href.replace(/^mailto:/, '')}
              </a>
            )}
            <a
              href={githubProfile.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`GitHub profile of ${githubProfile.username} (opens in new tab)`}
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent hover:underline hover:underline-offset-4"
            >
              github.com/{githubProfile.username}
              <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
            </a>
          </p>
          <p className="mt-4 flex flex-wrap gap-3 print:hidden">
            <a
              href={resumeDownload.path}
              download={resumeDownload.filename}
              className={getButtonClassName('primary', 'md')}
            >
              <Download aria-hidden="true" />
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className={getButtonClassName('outline', 'md')}
            >
              <Printer aria-hidden="true" />
              Print / save as PDF
            </button>
          </p>
        </FadeIn>
      </Section>

      <Section
        variant="secondary"
        spacing="md"
        containerSize="lg"
        aria-labelledby="resume-experience-heading"
      >
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Experience</p>
          <h2 id="resume-experience-heading" className="mt-4 text-h2">
            Experience
          </h2>
        </FadeIn>
        <ul className="mt-10 space-y-4">
          {experience.map((entry) => (
            <li key={entry.id}>
              <FadeIn>
                <Card padding="md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-h4">{entry.role}</h3>
                    <p className="font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                      {[
                        entry.company,
                        entry.employmentType,
                        entry.startDate
                          ? formatDateRange(entry.startDate, entry.endDate ?? null)
                          : undefined,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                    </p>
                  </div>
                  <p className="mt-2 max-w-3xl text-foreground-secondary">{entry.summary}</p>
                  {entry.highlights && entry.highlights.length > 0 && (
                    <ul className="mt-3 space-y-2">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5 text-foreground-secondary">
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="md" containerSize="lg" aria-labelledby="resume-skills-heading">
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Skills</p>
          <h2 id="resume-skills-heading" className="mt-4 text-h2">
            Technologies
          </h2>
        </FadeIn>
        <div className="mt-10 grid gap-10 md:grid-cols-2">
          {groups.map((group) => (
            <FadeIn key={group.category.id}>
              <h3 className="font-mono text-overline text-foreground-secondary uppercase">
                {group.category.name}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${group.category.name} skills`}>
                {group.items.map((skill) => (
                  <li key={skill.id}>
                    <Badge variant="muted" size="sm">
                      {skill.name}
                    </Badge>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
        </div>
      </Section>

      <Section variant="secondary" spacing="md" containerSize="lg" aria-labelledby="resume-projects-heading">
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Projects</p>
          <h2 id="resume-projects-heading" className="mt-4 text-h2">
            Selected projects
          </h2>
        </FadeIn>
        <ul className="mt-10 space-y-4">
          {projects.map((project) => (
            <li key={project.id}>
              <FadeIn>
                <Card padding="md">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-h4">{project.title}</h3>
                    <p className="font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                      {[project.category, project.status?.replace('-', ' ')].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <p className="mt-2 max-w-3xl text-foreground-secondary">{project.summary}</p>
                  {project.stack.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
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
                    <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                      {project.links.map((link) => (
                        <a
                          key={`${link.label}-${link.url}`}
                          href={link.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${link.label} for ${project.title} (opens in new tab)`}
                          className="inline-flex min-h-11 items-center gap-1.5 text-body-sm font-semibold text-accent hover:underline hover:underline-offset-4"
                        >
                          {link.label}
                          <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
                        </a>
                      ))}
                    </p>
                  )}
                </Card>
              </FadeIn>
            </li>
          ))}
        </ul>
      </Section>

      <Section spacing="md" containerSize="lg" aria-labelledby="resume-education-heading">
        <FadeIn>
          <p className="font-mono text-overline text-accent uppercase">Education</p>
          <h2 id="resume-education-heading" className="mt-4 text-h2">
            Education
          </h2>
        </FadeIn>
        <ul className="mt-10 space-y-6">
          {education.map((entry) => (
            <li key={entry.id} className="flex flex-col gap-1 border-t border-accent/50 pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
              <div>
                <h3 className="text-h4">{entry.qualification}</h3>
                {entry.institution && <p className="mt-1 font-medium">{entry.institution}</p>}
                {entry.description && <p className="mt-2 text-foreground-secondary">{entry.description}</p>}
              </div>
              {entry.startDate && (
                <p className="shrink-0 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                  {formatDateRange(entry.startDate, entry.endDate ?? null)}
                </p>
              )}
            </li>
          ))}
        </ul>
      </Section>
    </MotionConfig>
  );
}
