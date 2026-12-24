import { Check } from 'lucide-react';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

const practices = [
  {
    title: 'Return to fundamentals',
    description:
      'Revisit core concepts regularly; depth in the basics compounds quietly into better judgement everywhere else.',
  },
  {
    title: 'Learn by building',
    description:
      'Turn new ideas into working software, however small. A finished experiment teaches more than ten unfinished notes.',
  },
  {
    title: 'Reflect and refine',
    description:
      'Review what was built, what broke, and what surprised me — then improve the approach, not just the code.',
  },
] as const;

/**
 * About personal-development section (Phase 06-D).
 * Principles about continuous learning and discipline, framed as
 * practice — no personal achievements are claimed.
 */
export function PersonalDevelopmentSection() {
  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="xl"
      aria-labelledby="personal-development-heading"
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-5">
          <PageSectionHeading
            eyebrow="03 — Growth"
            title="Growth is a practice, not an event"
            headingId="personal-development-heading"
          />
          <div className="mt-5 space-y-4 text-foreground-secondary">
            <p>
              Technology moves, and so does good practice with it.
              Staying current is less about chasing every new tool and
              more about keeping the underlying skills sharp enough to
              evaluate any tool on its merits.
            </p>
            <p>
              Discipline, to me, is mostly design: small, consistent
              effort; honest feedback from actually building things; and
              the patience to understand before optimising. Technical
              growth follows from that loop, repeated over time.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.12} className="lg:col-span-7">
          <ul className="space-y-6">
            {practices.map((practice) => (
              <li key={practice.title} className="flex gap-3">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                <div>
                  <h3 className="text-h4">{practice.title}</h3>
                  <p className="mt-1.5 max-w-xl text-foreground-secondary">
                    {practice.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </Section>
  );
}
