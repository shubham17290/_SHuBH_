import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

/**
 * Projects page header (Phase 07-A): editorial eyebrow, the exact
 * "Selected Projects" heading, and a short interests introduction.
 * No achievements, metrics, or project claims are made here.
 */
export function ProjectsHeaderSection() {
  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="projects-title">
      <FadeIn className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
          Portfolio — Projects
        </p>
        <h1 id="projects-title" className="mt-6 text-display">
          Selected Projects<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-body-lg text-foreground-secondary">
          A selection of software I build and explore — from focused
          experiments to fuller applications. Each project below is drawn
          from the project registry and links to its public repository or
          live demo where one is available.
        </p>
      </FadeIn>
    </Section>
  );
}
