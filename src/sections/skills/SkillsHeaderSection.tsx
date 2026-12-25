import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

/**
 * Skills page header (Phase 06).
 * Sets the honesty contract for the page up front: names and
 * categories only — no proficiency scores, levels, or bars.
 */
export function SkillsHeaderSection() {
  return (
    <Section spacing="md" containerSize="xl" aria-labelledby="skills-title">
      <FadeIn className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
          Skills
        </p>
        <h1 id="skills-title" className="mt-6 text-display">
          Skills<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-body-lg text-foreground-secondary">
          The technologies behind the work on this site — full-stack web
          development, AI and machine learning, data systems and the
          tools that tie them together. Every technology listed here is
          used in a project you can open and inspect.
        </p>
      </FadeIn>
    </Section>
  );
}
