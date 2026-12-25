import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

/**
 * Experience page header (Phase 08-A): editorial eyebrow, the exact
 * "Experience" heading, and a concise introduction. No employers,
 * titles, dates, or achievements are asserted here.
 */
export function ExperienceHeaderSection() {
  return (
    <Section spacing="md" containerSize="xl" aria-labelledby="experience-title">
      <FadeIn className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
          Career
        </p>
        <h1 id="experience-title" className="mt-6 text-display">
          Experience<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-body-lg text-foreground-secondary">
          Roles, education and the work behind them — presented plainly.
          Project work is covered in depth on the Projects page; this
          page collects the formal record: experience and education.
        </p>
      </FadeIn>
    </Section>
  );
}
