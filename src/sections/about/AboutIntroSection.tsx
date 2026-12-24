import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';

const facts = [
  { label: 'Name', value: 'Shubham Maurya' },
  { label: 'Role', value: 'Software Engineer / Developer' },
  { label: 'Background', value: 'B.Tech — Computer Science & Engineering' },
  {
    label: 'Interests',
    value: 'Problem-solving · Fundamentals · Maintainable software',
  },
] as const;

/**
 * About introduction (Phase 06-A): professional identity plus a factual
 * at-a-glance card. Every value shown was provided/verified for this
 * portfolio — no employer, dates, grades, or metrics are asserted.
 */
export function AboutIntroSection() {
  return (
    <Section spacing="lg" containerSize="xl" aria-labelledby="about-title">
      <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
        <FadeIn className="lg:col-span-7">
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

        <FadeIn delay={0.15} className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div aria-hidden="true" className="ds-glow absolute inset-0" />
            <Card variant="elevated" padding="lg" className="relative z-raised">
              <h2 className="font-mono text-overline text-accent uppercase">
                At a glance
              </h2>
              <dl className="mt-4">
                {facts.map((fact) => (
                  <div
                    key={fact.label}
                    className="flex items-baseline justify-between gap-6 border-b border-line/60 py-3.5 last:border-b-0 last:pb-0"
                  >
                    <dt className="shrink-0 font-mono text-caption tracking-[0.14em] text-foreground-secondary uppercase">
                      {fact.label}
                    </dt>
                    <dd className="text-right font-medium text-foreground-primary">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </Card>
          </div>
        </FadeIn>
      </div>
    </Section>
  );
}
