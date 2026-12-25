import { ArrowUpRight, Github } from 'lucide-react';

import { githubProfile } from '../../data/github';
import { Section } from '../../components/layout/Section';
import { getButtonClassName } from '../../components/ui/buttonStyles';
import { FadeIn } from '../home/FadeIn';

/**
 * GitHub profile header (Phase 09-A).
 * Shows the verified username and a link to the actual profile.
 * No statistics (followers, stars, contributions, counts) are
 * displayed — none are verified, and no live API is in scope.
 */
export function GithubHeaderSection() {
  return (
    <Section spacing="md" containerSize="xl" aria-labelledby="github-title">
      <FadeIn className="max-w-3xl">
        <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
          <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
          GitHub Profile
        </p>
        <h1
          id="github-title"
          className="mt-6 text-display [overflow-wrap:anywhere]"
        >
          <span className="align-top text-[0.45em] text-accent">@</span>
          {githubProfile.username}
        </h1>
        <p className="mt-6 text-body-lg text-foreground-secondary">
          Project source code lives under this profile. Selected
          repositories from the project registry are showcased below;
          the full collection — including work in progress — is on
          GitHub itself.
        </p>
        <p className="mt-8">
          <a
            href={githubProfile.url}
            target="_blank"
            rel="noreferrer"
            aria-label={`View the GitHub profile of ${githubProfile.username} (opens in new tab)`}
            className={`${getButtonClassName('primary', 'lg')} w-full sm:w-auto`}
          >
            <Github aria-hidden="true" className="size-5" />
            View GitHub profile
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </p>
      </FadeIn>
    </Section>
  );
}
