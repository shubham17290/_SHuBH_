import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

/**
 * Journal page header (Phase 09-A): editorial eyebrow, the exact
 * "Notes from the Build." heading, and a concise introduction.
 * No articles, dates, or reading times are asserted here.
 */
export function JournalHeaderSection() {
  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="journal-title">
      <FadeIn className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
          Engineering Journal
        </p>
        <h1 id="journal-title" className="mt-6 text-display">
          Notes from the Build<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-body-lg text-foreground-secondary">
          Engineering knowledge, documented as it is earned — lessons
          from building software, trade-offs worth remembering, and
          techniques that held up in practice.
        </p>
      </FadeIn>
    </Section>
  );
}
