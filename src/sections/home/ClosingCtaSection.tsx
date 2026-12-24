import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { Section } from '../../components/layout/Section';
import { Divider } from '../../components/ui/Divider';
import { getButtonClassName } from '../../components/ui/buttonStyles';
import { FadeIn } from './FadeIn';

/**
 * Home closing invitation (Phase 05-E).
 * Centred, quiet sign-off routing to the existing Contact/Projects
 * destinations — hierarchy flips the hero (contact is primary here).
 */
export function ClosingCtaSection() {
  return (
    <Section spacing="lg" containerSize="md" aria-labelledby="closing-cta-heading">
      <FadeIn className="mx-auto max-w-3xl text-center">
        <div className="mx-auto w-16">
          <Divider tone="accent" />
        </div>
        <p className="mt-8 font-mono text-overline text-accent uppercase">
          04 — Next steps
        </p>
        <h2 id="closing-cta-heading" className="mt-4 text-h2">
          Let&apos;s build something thoughtful.
        </h2>
        <p className="mt-5 text-body-lg text-foreground-secondary">
          Explore the work, or get in touch to start a conversation —
          either is a good place to begin.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <Link
            to={ROUTES.contact}
            className={`${getButtonClassName('primary', 'lg')} w-full sm:w-auto`}
          >
            Get in Touch
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            to={ROUTES.projects}
            className={`${getButtonClassName('outline', 'lg')} w-full sm:w-auto`}
          >
            Explore Projects
          </Link>
        </div>
      </FadeIn>
    </Section>
  );
}
