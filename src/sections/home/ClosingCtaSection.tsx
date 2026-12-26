import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { Section } from '../../components/layout/Section';
import { Divider } from '../../components/ui/Divider';
import { getButtonClassName } from '../../components/ui/buttonStyles';
import { FadeIn } from './FadeIn';

/**
 * Home closing invitation — centred sign-off routing to Contact, Résumé, and Projects.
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
          Open to Internship &amp; Engineering Opportunities.
        </h2>
        <p className="mt-5 text-body-lg text-foreground-secondary">
          Currently seeking Full Stack, Software Engineering, and AI/ML Developer
          Internships (Remote or Relocation). Explore the projects, download my
          résumé, or reach out directly.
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
            to={ROUTES.resume}
            className={`${getButtonClassName('outline', 'lg')} w-full sm:w-auto`}
          >
            View Résumé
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
