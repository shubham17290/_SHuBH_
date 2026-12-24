import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { Section } from '../../components/layout/Section';
import { FadeIn } from '../home/FadeIn';

const mindsetItems = [
  {
    title: 'Problem-solving first',
    description:
      'Start by understanding the problem, its constraints, and what success actually looks like. A clear problem statement makes the right solution much easier to recognise — and the wrong one much easier to avoid.',
  },
  {
    title: 'Computer science fundamentals',
    description:
      'Data structures and algorithms are not academic decoration; they are the vocabulary for choosing an approach that fits. Knowing the trade-offs means reaching for the simple tool that scales, not the fashionable one.',
  },
  {
    title: 'Maintainable software',
    description:
      'Code is read far more often than it is written. Clear naming, small honest interfaces, and predictable structure keep systems changeable with confidence long after the first version.',
  },
  {
    title: 'Learning through implementation',
    description:
      'Reading builds concepts, but building tests them against reality. Implementing, debugging, and refining real behaviour is where understanding becomes durable — and where the next question shows up.',
  },
] as const;

/**
 * About engineering-mindset section (Phase 06-B).
 * Numbered editorial rows (distinct from Home's column layout) framing
 * working principles and interests — no proficiency or experience claims.
 */
export function MindsetSection() {
  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="lg"
      aria-labelledby="mindset-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="01 — Mindset"
          title="How I approach engineering"
          headingId="mindset-heading"
          description="Four habits that shape how I learn, design, and build software."
        />
      </FadeIn>

      <FadeIn delay={0.1}>
        <ul className="mt-10">
          {mindsetItems.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col gap-2 border-t border-line py-7 first:border-t-0 first:pt-0 sm:flex-row sm:gap-10"
            >
              <span
                aria-hidden="true"
                className="shrink-0 pt-1 font-mono text-body-sm text-accent sm:w-12"
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div className="max-w-3xl">
                <h3 className="text-h4">{item.title}</h3>
                <p className="mt-2 text-foreground-secondary">{item.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </FadeIn>
    </Section>
  );
}
