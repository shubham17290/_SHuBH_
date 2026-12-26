import { Briefcase, Check } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { getButtonClassName } from '../../components/ui/buttonStyles';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { experience } from '../../data/experience';
import { formatMonthYear } from '../../lib/dates';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';

/**
 * Experience timeline (Phase 08-B).
 * Renders registry entries in registry order as a semantic ordered
 * timeline. Every optional field (location, employment type,
 * highlights, technologies) is shown only when present — with an
 * empty registry a designed empty state replaces the timeline and
 * no employers, dates, or responsibilities are invented.
 */
export function ExperienceTimelineSection() {
  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="lg"
      aria-labelledby="experience-timeline-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="01 — Experience"
          title="Professional experience"
          headingId="experience-timeline-heading"
          description="Roles and organizations, most recent first."
        />
      </FadeIn>

      {experience.length === 0 ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <Briefcase aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">Experience so far, in projects</h3>
            <p className="mt-3 max-w-2xl text-foreground-secondary">
              No formal roles to list yet — the experience on this site
              lives in the work itself: full-stack platforms, AI
              applications and systems projects, each with its stack and
              (where public) source code and live demo. Education is
              listed below.
            </p>
            <p className="mt-6 flex flex-wrap gap-3">
              <Link to={ROUTES.projects} className={getButtonClassName('primary', 'md')}>
                View projects
              </Link>
              <Link to={ROUTES.contact} className={getButtonClassName('outline', 'md')}>
                Get in touch
              </Link>
            </p>
          </Card>
        </FadeIn>
      ) : (
        <FadeIn delay={0.1} className="mt-12">
          {/* The rail is a sibling of the <ol>, not a child: an <ol>'s
              content model only allows <li> children, and a direct
              <span> inside it is invalid HTML. */}
          <div className="relative">
            <span
              aria-hidden="true"
              className="absolute bottom-2 left-[5px] top-2 w-px bg-line"
            />
            <ol className="space-y-12">
              {experience.map((entry) => (
              <li key={entry.id} className="relative pl-10 sm:pl-14">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-2 flex size-[11px] items-center justify-center rounded-full border border-accent/70 bg-background"
                >
                  <span className="size-1.5 rounded-full bg-accent" />
                </span>

                {(entry.dateLabel ||
                  entry.startDate ||
                  entry.location ||
                  entry.employmentType) && (
                  <p className="font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                    {entry.dateLabel ??
                      (entry.startDate && (
                        <>
                          <time dateTime={entry.startDate}>
                            {formatMonthYear(entry.startDate)}
                          </time>
                          {' — '}
                          {entry.endDate ? (
                            <time dateTime={entry.endDate}>
                              {formatMonthYear(entry.endDate)}
                            </time>
                          ) : (
                            'Present'
                          )}
                        </>
                      ))}
                    {entry.location && (
                      <>
                        {entry.dateLabel || entry.startDate ? ' · ' : ''}
                        {entry.location}
                      </>
                    )}
                    {entry.employmentType && (
                      <>
                        {entry.dateLabel || entry.startDate || entry.location
                          ? ' · '
                          : ''}
                        {entry.employmentType}
                      </>
                    )}
                  </p>
                )}

                <h3 className="mt-2.5 text-h3">{entry.role}</h3>
                <p className="mt-1.5 font-semibold text-accent">{entry.company}</p>
                <p className="mt-3 max-w-3xl text-foreground-secondary">{entry.summary}</p>

                {entry.highlights && entry.highlights.length > 0 && (
                  <>
                    <h4 className="mt-6 font-mono text-overline text-foreground-secondary uppercase">
                      Responsibilities &amp; highlights
                    </h4>
                    <ul className="mt-3 space-y-2">
                      {entry.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5">
                          <Check
                            aria-hidden="true"
                            className="mt-1 size-4 shrink-0 text-accent"
                          />
                          <span className="text-foreground-secondary">{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                {entry.technologies && entry.technologies.length > 0 && (
                  <>
                    <h4 className="mt-6 font-mono text-overline text-foreground-secondary uppercase">
                      Technologies
                    </h4>
                    <ul
                      className="mt-3 flex flex-wrap gap-2"
                      aria-label={`${entry.role} technologies`}
                    >
                      {entry.technologies.map((tech) => (
                        <li key={tech}>
                          <Badge variant="muted" size="sm">
                            {tech}
                          </Badge>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </li>
              ))}
            </ol>
          </div>
        </FadeIn>
      )}
    </Section>
  );
}
