import { MailQuestion } from 'lucide-react';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { contactMethods } from '../../data/contact';
import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';
import { ContactMethodCard } from './ContactMethodCard';

/**
 * Verified contact methods (Phase 10-B/D).
 * Renders one card per method present in the typed contact
 * configuration — unavailable channels are omitted entirely, never
 * shown as fake placeholders. While only the verified GitHub
 * profile exists, a short note explains that additional channels
 * will appear once their details are supplied and verified.
 */
export function ContactMethodsSection() {
  const hasAdditionalChannels = contactMethods.some(
    (method) => method.kind !== 'github',
  );

  return (
    <Section
      variant="secondary"
      spacing="md"
      containerSize="lg"
      aria-labelledby="contact-methods-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="01 — Contact methods"
          title="Ways to reach me"
          headingId="contact-methods-heading"
          description="Verified direct channels. Each card links straight to its destination — there is no contact form on this site."
        />
      </FadeIn>

      {contactMethods.length === 0 ? (
        <FadeIn delay={0.1} className="mt-12">
          <Card variant="outline" padding="lg" className="border-dashed">
            <span className="inline-flex size-12 items-center justify-center rounded-full border border-line bg-card text-accent">
              <MailQuestion aria-hidden="true" className="size-5" />
            </span>
            <h3 className="mt-5 text-h3">No contact channels listed yet</h3>
            <p className="mt-3 max-w-2xl text-foreground-secondary">
              Verified contact details will be listed here as they are
              supplied. Nothing is shown speculatively.
            </p>
          </Card>
        </FadeIn>
      ) : (
        <>
          <FadeIn delay={0.1} className="mt-12">
            <ul className="grid gap-6 sm:grid-cols-2">
              {contactMethods.map((method) => (
                <li key={method.id}>
                  <ContactMethodCard method={method} />
                </li>
              ))}
            </ul>
          </FadeIn>

          {!hasAdditionalChannels && (
            <FadeIn delay={0.15} className="mt-10">
              <p className="max-w-2xl text-body-sm text-foreground-secondary">
                Additional contact channels — such as email or LinkedIn —
                will appear here when verified details are supplied.
                Until then, GitHub is the way to get in touch.
              </p>
            </FadeIn>
          )}
        </>
      )}
    </Section>
  );
}
