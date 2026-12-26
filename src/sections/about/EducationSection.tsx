import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { getButtonClassName } from '../../components/ui/buttonStyles';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { education } from '../../data/education';
import { formatDateRange } from '../../lib/dates';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';

/**
 * Education section — reused by About and Experience pages from the
 * single typed education registry.
 */
export function EducationSection() {
  return (
    <Section spacing="md" containerSize="lg" aria-labelledby="education-heading">
      <FadeIn>
        <PageSectionHeading
          eyebrow="02 — Education"
          title="Education"
          headingId="education-heading"
          description="Bachelor of Technology in Computer Science & Engineering at MGIMT, Lucknow (Dr. A.P.J. Abdul Kalam Technical University — AKTU)."
        />
      </FadeIn>

      {education.length === 0 ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <GraduationCap aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">B.Tech — Computer Science &amp; Engineering</h3>
            <p className="mt-3 max-w-2xl text-foreground-secondary">
              My formal background is in Computer Science and Engineering.
              The projects on this site are where that foundation gets
              put to work — take a look at what has been built with it.
            </p>
            <p className="mt-6">
              <Link to={ROUTES.projects} className={getButtonClassName('outline', 'md')}>
                View projects
              </Link>
            </p>
          </Card>
        </FadeIn>
      ) : (
        <FadeIn delay={0.1} className="mt-12">
          <ul className="space-y-8">
            {education.map((entry) => {
              const degreeTitle = entry.fieldOfStudy
                ? `${entry.qualification} — ${entry.fieldOfStudy}`
                : entry.qualification;
              const dateDisplay =
                entry.dateLabel ??
                (entry.startDate ? formatDateRange(entry.startDate, entry.endDate ?? null) : null);

              return (
                <li
                  key={entry.id}
                  className="flex flex-col gap-2 border-t border-accent/50 pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                >
                  <div className="max-w-2xl">
                    <h3 className="text-h4">{degreeTitle}</h3>
                    {(entry.institution || entry.university) && (
                      <p className="mt-1 font-medium text-foreground-primary">
                        {entry.institution}
                        {entry.institution && entry.university ? ` · ${entry.university}` : entry.university}
                      </p>
                    )}
                    {entry.grade && (
                      <p className="mt-2">
                        <Badge variant="accent" size="sm">
                          {entry.grade}
                        </Badge>
                      </p>
                    )}
                    {entry.description && (
                      <p className="mt-2 text-foreground-secondary">{entry.description}</p>
                    )}
                    {entry.coursework && entry.coursework.length > 0 && (
                      <div className="mt-4">
                        <p className="font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                          Relevant Coursework
                        </p>
                        <ul className="mt-2.5 flex flex-wrap gap-2" aria-label="Relevant coursework">
                          {entry.coursework.map((course) => (
                            <li key={course}>
                              <Badge variant="muted" size="sm">
                                {course}
                              </Badge>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  {dateDisplay && (
                    <p className="shrink-0 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                      {dateDisplay}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </FadeIn>
      )}
    </Section>
  );
}
