import { Braces } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { getButtonClassName } from '../../components/ui/buttonStyles';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { skillCategories, skills } from '../../data/skills';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';

/**
 * Categorised skills presentation (Phase 06).
 * Groups registry entries by their SkillCategory (orphans fall back to
 * "Other technologies") and shows names only — stored level/experience
 * fields are deliberately never rendered as claims. With empty
 * registries a designed empty state explains the source of truth.
 */
export function SkillCategoriesSection() {
  const categorizedIds = new Set(skillCategories.map((category) => category.id));
  const groups = skillCategories
    .map((category) => ({
      id: category.id,
      name: category.name,
      description: category.description,
      items: skills.filter((skill) => skill.categoryId === category.id),
    }))
    .filter((group) => group.items.length > 0);
  const uncategorized = skills.filter((skill) => !categorizedIds.has(skill.categoryId));
  const hasSkills = skills.length > 0;

  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="xl"
      aria-labelledby="skill-categories-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="01 — Toolkit"
          title="By category"
          headingId="skill-categories-heading"
          description="Grouped by the kind of work each technology does in the projects — interfaces, servers, data stores, models and tooling."
        />
      </FadeIn>

      {!hasSkills ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <Braces aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">See the technologies in use</h3>
            <p className="mt-3 max-w-2xl text-foreground-secondary">
              Every technology on this page comes from a live project —
              head to the project list to see each stack in action, with
              source code and live demos where available.
            </p>
            <p className="mt-6">
              <Link to={ROUTES.projects} className={getButtonClassName('outline', 'md')}>
                View projects
              </Link>
            </p>
          </Card>
        </FadeIn>
      ) : (
        <ul className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {groups.map((group, index) => (
            <li key={group.id}>
              <FadeIn delay={index * 0.06} className="h-full">
                <Card variant="default" padding="lg" className="h-full">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-h4">{group.name}</h3>
                    <span className="shrink-0 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                      {group.items.length} listed
                    </span>
                  </div>
                  {group.description && (
                    <p className="mt-2 text-body-sm text-foreground-secondary">
                      {group.description}
                    </p>
                  )}
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.name} skills`}>
                    {group.items.map((skill) => (
                      <li key={skill.id}>
                        <Badge variant="muted">{skill.name}</Badge>
                      </li>
                    ))}
                  </ul>
                </Card>
              </FadeIn>
            </li>
          ))}
          {uncategorized.length > 0 && (
            <li>
              <FadeIn delay={groups.length * 0.06} className="h-full">
                <Card variant="default" padding="lg" className="h-full">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-h4">Other technologies</h3>
                    <span className="shrink-0 font-mono text-caption tracking-[0.12em] text-foreground-secondary uppercase">
                      {uncategorized.length} listed
                    </span>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Other technologies">
                    {uncategorized.map((skill) => (
                      <li key={skill.id}>
                        <Badge variant="muted">{skill.name}</Badge>
                      </li>
                    ))}
                  </ul>
                </Card>
              </FadeIn>
            </li>
          )}
        </ul>
      )}
    </Section>
  );
}
