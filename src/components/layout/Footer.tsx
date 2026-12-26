import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { navigationItems } from '../../data/navigation';
import { profile } from '../../data/profile';
import { Container } from './Container';

/**
 * Application footer (every page): brand + copyright, repeat navigation,
 * GitHub/LinkedIn/résumé links and back-to-top.
 */
export function Footer() {
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <footer className="border-t border-line/70 bg-background-secondary">
      <Container size="xl" className="py-10 sm:py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-base font-semibold tracking-[0.22em] uppercase">
              Shubham<span aria-hidden="true" className="text-accent">.</span>
            </p>
            <p className="mt-3 max-w-sm text-body-sm text-foreground-secondary">
              {profile.role} — B.Tech CSE (AKTU · CGPA {profile.cgpa}). Full-stack
              web applications and applied AI systems.
            </p>
            <p className="mt-4 text-caption text-foreground-secondary">
              © {year} {profile.name}. Built with React, TypeScript &amp; Vite.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-1">
              {navigationItems
                .filter((item) => !item.external)
                .map((item) => (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className="inline-flex min-h-11 items-center text-body-sm font-medium text-foreground-secondary transition-colors duration-base ease-standard hover:text-foreground-primary"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              <li>
                <Link
                  to={ROUTES.resume}
                  className="inline-flex min-h-11 items-center text-body-sm font-medium text-foreground-secondary transition-colors duration-base ease-standard hover:text-foreground-primary"
                >
                  Résumé
                </Link>
              </li>
              <li>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Shubham Maurya on LinkedIn (opens in new tab)"
                  className="inline-flex min-h-11 items-center gap-1.5 text-body-sm font-medium text-foreground-secondary transition-colors duration-base ease-standard hover:text-foreground-primary"
                >
                  <Linkedin aria-hidden="true" className="size-4 shrink-0" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`GitHub profile of ${profile.githubHandle} (opens in new tab)`}
                  className="inline-flex min-h-11 items-center gap-1.5 text-body-sm font-medium text-foreground-secondary transition-colors duration-base ease-standard hover:text-foreground-primary"
                >
                  <Github aria-hidden="true" className="size-4 shrink-0" />
                  GitHub
                </a>
              </li>
            </ul>
          </nav>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 self-start rounded-full border border-line bg-card/60 px-4 text-body-sm font-semibold text-foreground-secondary transition-colors duration-base ease-standard hover:border-accent/60 hover:text-accent"
          >
            <ArrowUp aria-hidden="true" className="size-4 shrink-0" />
            Back to top
          </button>
        </div>
      </Container>
    </footer>
  );
}
