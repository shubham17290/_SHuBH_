import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../app/routes';
import { Section } from '../components/layout/Section';
import { getButtonClassName } from '../components/ui/buttonStyles';
import { FadeIn } from '../sections/home/FadeIn';

/**
 * Catch-all route: rendered for any unmatched URL. Designed dead-end
 * avoidance — every 404 offers a way home or into the work, instead
 * of a bare message with no exit.
 */
export function NotFoundPage() {
  return (
    <Section spacing="lg" containerSize="lg" aria-labelledby="not-found-title">
      <FadeIn className="max-w-2xl">
        <p className="font-mono text-overline text-accent uppercase">Error 404</p>
        <h1 id="not-found-title" className="mt-4 text-h1">
          Page not found
        </h1>
        <p className="mt-4 text-body-lg text-foreground-secondary">
          The page you requested does not exist — it may have moved, or
          the address may be incorrect. Here are the two best places to
          pick up from:
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link to={ROUTES.home} className={`${getButtonClassName('primary', 'lg')} w-full sm:w-auto`}>
            Back to home
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link to={ROUTES.projects} className={`${getButtonClassName('outline', 'lg')} w-full sm:w-auto`}>
            Explore projects
          </Link>
        </div>
      </FadeIn>
    </Section>
  );
}
