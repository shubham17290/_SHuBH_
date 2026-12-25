import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { ROUTES } from '../../app/routes';
import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { getButtonClassName } from '../../components/ui/buttonStyles';
import { FadeIn } from './FadeIn';
import portraitFallback from '../../assets/shubham_1-1024.jpg';
import portrait640 from '../../assets/shubham_1-640.webp';
import portrait1024 from '../../assets/shubham_1-1024.webp';

/**
 * Home hero (Phase 05-A).
 * Identity first, portrait visual (responsive WebP with a compressed
 * JPEG fallback). No employment/availability or experience claims
 * are made — none were provided or verified.
 */
export function HeroSection() {
  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="home-hero-title">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="min-w-0 lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
            <span aria-hidden="true" className="h-px w-10 shrink-0 bg-accent/70" />
            <span className="min-w-0">Software Engineer · Developer</span>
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
          <p className="mt-5">
            <Link
              to={ROUTES.resume}
              className="group inline-flex min-h-11 items-center gap-2 text-body-sm font-semibold text-accent transition-colors duration-base ease-standard hover:text-foreground-primary hover:underline hover:underline-offset-4"
            >
              View résumé
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-base ease-standard motion-safe:group-hover:translate-x-0.5"
              />
            </Link>
          </p>
        </FadeIn>

        <FadeIn delay={0.15} className="min-w-0 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div aria-hidden="true" className="ds-glow absolute inset-0" />
            <Card
              variant="elevated"
              padding="none"
              className="relative z-raised overflow-hidden"
            >
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${portrait640} 640w, ${portrait1024} 1024w`}
                  sizes="(min-width: 1024px) 480px, (max-width: 640px) calc(100vw - 2.5rem), 576px"
                />
                <img
                  src={portraitFallback}
                  alt="Portrait of Shubham Maurya"
                  width={1024}
                  height={1024}
                  loading="eager"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover object-top sm:aspect-[1/1] lg:aspect-[4/5]"
                />
              </picture>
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
