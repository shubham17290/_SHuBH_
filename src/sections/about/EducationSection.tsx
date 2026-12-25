import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { getButtonClassName } from '../../components/ui/buttonStyles';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { education } from '../../data/education';
import { formatDateRange } from '../../lib/dates';
import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';

/**
 * Education section (Phase 06-C; reused by the Experience page in
 * Phase 08 — one implementation, one registry, no duplicated content).
 * Renders entries exclusively from the typed education registry. The
 * registry currently has no verified entries (no institution, grades,
 * or dates were provided), so a tasteful empty state is shown and
 * nothing is fabricated. The B.Tech CSE background itself is stated
 * in the section description, where it was provided.
 */
export function EducationSection() {
  return (
    <Section spacing="md" containerSize="lg" aria-labelledby="education-heading">
      <FadeIn>
        <PageSectionHeading
          eyebrow="02 — Education"
          title="Education"
          headingId="education-heading"
          description="My background is in Computer Science and Engineering (B.Tech) — the foundations behind the problem-solving and systems work on this site."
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
            {education.map((entry) => (
              <li
                key={entry.id}
                className="flex flex-col gap-1 border-t border-accent/50 pt-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
              >
                <div className="max-w-2xl">
                  <h3 className="text-h4">{entry.qualification}</h3>
                  {(entry.institution || entry.fieldOfStudy) && (
                    <p className="mt-1 font-medium text-foreground-primary">
                      {entry.institution}
                      {entry.institution && entry.fieldOfStudy ? ` — ${entry.fieldOfStudy}` : ''}
                      {!entry.institution && entry.fieldOfStudy}
                    </p>
                  )}
                  {entry.description && (
                    <p className="mt-2 text-foreground-secondary">{entry.description}</p>
                  )}
                </div>
                {entry.startDate && (
                  <p className="shrink-0 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                    {formatDateRange(entry.startDate, entry.endDate ?? null)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </FadeIn>
      )}
    </Section>
  );
}
