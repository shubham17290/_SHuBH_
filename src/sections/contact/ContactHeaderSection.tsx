import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

/**
 * Contact page header (Phase 10-A): editorial eyebrow, the exact
 * "Let's Connect." heading, and a restrained introduction. No
 * channels or claims are asserted beyond what the contact
 * configuration verifies.
 */
export function ContactHeaderSection() {
  return (
    <Section spacing="md" containerSize="xl" aria-labelledby="contact-title">
      <FadeIn className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
          Get in Touch
        </p>
        <h1 id="contact-title" className="mt-6 text-display">
          Let&apos;s Connect<span className="text-accent">.</span>
        </h1>
        <p className="mt-6 text-body-lg text-foreground-secondary">
          Email is the fastest way to reach me — whether it is an
          opportunity, a question about a project, or a good technical
          conversation. Every channel below links straight to its
          destination.
        </p>
      </FadeIn>
    </Section>
  );
}
