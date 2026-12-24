import { Section } from '../../components/layout/Section';
import { FadeIn } from './FadeIn';
import { SectionHeading } from './SectionHeading';

const principles = [
  {
    title: 'Problem-solving',
    description:
      'Break a problem down until every piece is understandable, then solve the smallest honest version of it first.',
  },
  {
    title: 'Fundamentals',
    description:
      'Rely on foundations that hold up: clear models, simple interfaces, and behaviour that is easy to reason about.',
  },
  {
    title: 'Maintainability',
    description:
      'Write code the next person can change with confidence — readable structure over clever shortcuts.',
  },
  {
    title: 'Learning by building',
    description:
      'Understanding deepens through implementation: build it, test it, reflect on it, and refine it.',
  },
] as const;

/**
 * Home engineering-philosophy section (Phase 05-B).
 * Editorial numbered principles — no claims beyond working principles.
 */
export function PhilosophySection() {
  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="xl"
      aria-labelledby="philosophy-heading"
    >
      <SectionHeading
        eyebrow="01 — Philosophy"
        title="Engineering, treated as craft"
        headingId="philosophy-heading"
        description="Good software starts before code: understanding the problem, its constraints, and the people who will rely on what gets built."
      />

      <FadeIn delay={0.1}>
        <ul className="mt-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {principles.map((principle, index) => (
            <li key={principle.title} className="border-t border-accent/50 pt-5">
              <span aria-hidden="true" className="font-mono text-caption text-accent">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-3 text-h4">{principle.title}</h3>
              <p className="mt-3 text-foreground-secondary">{principle.description}</p>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  );
}
