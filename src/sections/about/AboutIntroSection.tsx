import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';
import portraitFallback from '../../assets/shubham_1-1024.jpg';
import portrait640 from '../../assets/shubham_1-640.webp';
import portrait1024 from '../../assets/shubham_1-1024.webp';

const facts = [
  { label: 'Name', value: 'Shubham Maurya' },
  { label: 'Role', value: 'Software Engineer / Developer' },
  { label: 'Location', value: 'Uttar Pradesh, India' },
  { label: 'Background', value: 'B.Tech CSE — AKTU (Expected 2027)' },
  {
    label: 'Interests',
    value: 'Problem-solving · Fundamentals · Maintainable software',
  },
] as const;

/**
 * About introduction (Phase 06-A; portrait added in Phase 14.1):
 * professional identity plus a factual at-a-glance card. The portrait
 * (`src/assets/shubham_1.png`, shown via responsive WebP derivatives
 * with the original PNG as fallback) sits above the card in the same
 * visual column. Every value shown was provided/verified for this
 * portfolio — no employer, dates, grades, or metrics are asserted.
 */
export function AboutIntroSection() {
  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="about-title">
      <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="min-w-0 lg:col-span-7">
          <p className="flex items-center gap-3 font-mono text-overline text-accent uppercase">
            <span aria-hidden="true" className="h-px w-10 bg-accent/70" />
            About
          </p>
          <h1 id="about-title" className="mt-6 text-display">
            Shubham <span className="ds-text-accent-gradient">Maurya</span>
          </h1>
          <div className="mt-6 max-w-2xl space-y-4 text-body-lg text-foreground-secondary">
            <p>
              Hello — I&apos;m Shubham Maurya, a software engineer with a
              background in Computer Science and Engineering (B.Tech). I
              build software for the web, with a preference for clean
              interfaces over whatever happens underneath them.
            </p>
            <p>
              My interests sit below the surface: how problems decompose,
              why fundamentals matter when systems grow, and how to keep
              code maintainable for the next person who touches it. This
              page is a short record of that mindset — and of the
              education behind it.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="min-w-0 lg:col-span-5">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div aria-hidden="true" className="ds-glow absolute inset-0" />
            <div className="relative z-raised space-y-6">
              <Card variant="elevated" padding="none" className="overflow-hidden">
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
                    loading="lazy"
                    decoding="async"
                    className="aspect-[1/1] w-full object-cover object-top"
                  />
                </picture>
              </Card>
              <Card variant="elevated" padding="lg">
                <h2 className="font-mono text-overline text-accent uppercase">
                  At a glance
                </h2>
                <dl className="mt-4">
                  {facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="flex flex-col gap-1 border-b border-line/60 py-3.5 last:border-b-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
                    >
                      <dt className="shrink-0 font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
                        {fact.label}
                      </dt>
                      <dd className="min-w-0 font-medium text-foreground-primary sm:text-right">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </div>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
