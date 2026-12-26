import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { profile } from '../../data/profile';
import { FadeIn } from '../home/FadeIn';
import portraitFallback from '../../assets/shubham_1-1024.jpg';
import portrait640 from '../../assets/shubham_1-640.webp';
import portrait1024 from '../../assets/shubham_1-1024.webp';

const facts = [
  { label: 'Name', value: profile.name },
  { label: 'Role', value: profile.role },
  { label: 'Education', value: 'B.Tech CSE — MGIMT, Lucknow (AKTU) · CGPA 8.26/10' },
  { label: 'Experience', value: 'IBM — AI Virtual Intern (PBEL, Jun – Aug 2026)' },
  { label: 'Location', value: `${profile.location} (${profile.availability})` },
  {
    label: 'Focus',
    value: 'Full Stack Web (React/Next.js/Node.js) · Applied AI/ML · C++ DSA',
  },
] as const;

/**
 * About introduction: professional identity plus a factual at-a-glance card.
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
              Hello — I&apos;m Shubham Maurya, a B.Tech Computer Science &amp;
              Engineering undergraduate at MGIMT, Lucknow (AKTU, Expected 2027,
              CGPA: 8.26/10) and an AI Virtual Intern with IBM&apos;s
              Project-Based Experiential Learning (PBEL) program.
            </p>
            <p>
              I build full-stack web applications and applied AI tools across
              React.js, Next.js, Vue.js, TypeScript, Node.js, Express.js,
              Python, Supabase, and PostgreSQL — focusing on clean interfaces,
              reliable APIs, Row Level Security, and well-tested software.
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
