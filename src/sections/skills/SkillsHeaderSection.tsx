import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

/**
 * Skills page header (Phase 06).
 * Sets the honesty contract for the page up front: names and
 * categories only — no proficiency scores, levels, or bars.
 */
export function SkillsHeaderSection() {
  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="skills-title">
      <FadeIn className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
          Skills
        </p>
        <h1 id="skills-title" className="mt-6 text-display">
          Skills<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-body-lg text-foreground-secondary">
          A categorised map of the technologies and computer-science areas
          I work with — listed plainly, by name and category only. No
          invented proficiency percentages, experience levels, or
          progress bars: if a technology is listed here, it is listed
          because it is really part of the toolkit.
        </p>
      </FadeIn>
    </Section>
  );
}
