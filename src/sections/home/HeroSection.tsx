import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { getButtonClassName } from '../../components/ui/buttonStyles';
import { FadeIn } from './FadeIn';

/**
 * Home hero (Phase 05-A).
 * Identity first, one restrained technical visual (a decorative code
 * panel, hidden from assistive tech). No employment/availability or
 * experience claims are made — none were provided or verified.
 */
export function HeroSection() {
  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="home-hero-title">
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
            Software Engineer · Developer
          </p>
          <h1 id="home-hero-title" className="mt-6 text-display">
            Shubham <span className="ds-text-accent-gradient">Maurya</span>
          </h1>
          <p className="mt-6 max-w-xl text-body-lg text-foreground-secondary">
            I build thoughtful software for the web — turning complex
            problems into clean interfaces and maintainable systems that
            people can rely on and enjoy using.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to={ROUTES.projects}
              className={`${getButtonClassName('primary', 'lg')} w-full sm:w-auto`}
            >
              Explore Projects
              <ArrowRight aria-hidden="true" />
            </Link>
            <Link
              to={ROUTES.contact}
              className={`${getButtonClassName('outline', 'lg')} w-full sm:w-auto`}
            >
              Get in Touch
            </Link>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="lg:col-span-5">
          <div aria-hidden="true" className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="ds-glow absolute inset-0" />
            <Card
              variant="elevated"
              padding="none"
              className="relative z-raised overflow-hidden"
            >
              <div className="flex items-center gap-2 border-b border-line/70 px-5 py-3.5">
                <span className="size-2.5 rounded-full bg-accent/80" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="size-2.5 rounded-full bg-line" />
                <span className="ml-2 font-mono text-caption text-foreground-secondary">
                  shubham — engineer.ts
                </span>
              </div>
              <pre className="overflow-x-auto px-5 py-5 font-mono text-body-sm leading-7 text-foreground-secondary">
                <code>
                  <span className="block">
                    <span className="text-accent">const</span>{' '}
                    <span className="text-foreground-primary">focus</span> = [
                  </span>
                  <span className="block pl-5">
                    <span className="text-foreground-primary">"fundamentals"</span>,
                  </span>
                  <span className="block pl-5">
                    <span className="text-foreground-primary">"maintainability"</span>,
                  </span>
                  <span className="block pl-5">
                    <span className="text-foreground-primary">"craft"</span>,
                  </span>
                  <span className="block">];</span>
                  <span className="block">
                    <span className="text-accent">function</span>{' '}
                    <span className="text-foreground-primary">build</span>(problem) {'{'}
                  </span>
                  <span className="block pl-5">
                    <span className="text-accent">return</span> solve(problem, {'{'} carefully:{' '}
                    <span className="text-foreground-primary">true</span> {'}'});
                  </span>
                  <span className="block">{'}'}</span>
                </code>
              </pre>
              <p className="border-t border-line/70 px-5 py-3.5 font-mono text-caption text-foreground-secondary">
                clean interfaces · maintainable systems · honest software
              </p>
            </Card>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
