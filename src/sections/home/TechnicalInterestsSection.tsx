import { ArrowRight, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { skillCategories, skills } from '../../data/skills';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';

const sectionLinkClassName =
  'group inline-flex min-h-11 items-center gap-2 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary hover:underline hover:underline-offset-4';

/**
 * Home technical-interests preview (Phase 05-D).
 * Reads from the skills registry and lists names only — proficiency
 * levels are deliberately never displayed. Registry is empty in this
 * phase, so a tasteful empty state renders instead of invented skills.
 */
export function TechnicalInterestsSection() {
  const categorizedIds = new Set(skillCategories.map((category) => category.id));
  const groups = skillCategories
    .map((category) => ({
      category,
      items: skills.filter((skill) => skill.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);
  const uncategorized = skills.filter((skill) => !categorizedIds.has(skill.categoryId));
  const hasInterests = skills.length > 0;

  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="xl"
      aria-labelledby="technical-interests-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-6">
        <SectionHeading
          eyebrow="03 — Technical interests"
          title="Technologies I explore"
          headingId="technical-interests-heading"
        />
        <FadeIn delay={0.1}>
          <Link to={ROUTES.skills} className={sectionLinkClassName}>
            Explore skills
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform duration-base ease-standard motion-safe:group-hover:translate-x-0.5"
            />
          </Link>
        </FadeIn>
      </div>

      {!hasInterests ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <Compass aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">Technologies in the projects</h3>
            <p className="mt-3 max-w-xl text-foreground-secondary">
              The full categorised toolkit lives on the Skills page. The
              projects show each technology in use — with source code
              and live demos where available.
            </p>
          </Card>
        </FadeIn>
      ) : (
        <div className="mt-12 space-y-10">
          {groups.map((group) => (
            <FadeIn key={group.category.id}>
              <h3 className="font-mono text-overline text-foreground-secondary uppercase">
                {group.category.name}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <li key={skill.id}>
                    <Badge variant="muted">{skill.name}</Badge>
                  </li>
                ))}
              </ul>
            </FadeIn>
          ))}
          {uncategorized.length > 0 && (
            <FadeIn>
              <h3 className="font-mono text-overline text-foreground-secondary uppercase">
                More
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {uncategorized.map((skill) => (
                  <li key={skill.id}>
                    <Badge variant="muted">{skill.name}</Badge>
                  </li>
                ))}
              </ul>
            </FadeIn>
          )}
        </div>
      )}
    </Section>
  );
}
