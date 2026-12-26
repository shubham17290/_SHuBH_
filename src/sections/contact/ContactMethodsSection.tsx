import { MailQuestion } from 'lucide-react';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { contactMethods } from '../../data/contact';
import { profile } from '../../data/profile';
import { Section } from '../../components/layout/Section';
import { Card } from '../../components/ui/Card';
import { FadeIn } from '../home/FadeIn';
import { ContactMethodCard } from './ContactMethodCard';

/**
 * Verified contact methods — renders directly from the typed contact registry.
 */
export function ContactMethodsSection() {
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
          description={`${profile.location} · ${profile.availability}. Email and phone include one-tap copy buttons.`}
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
        <FadeIn delay={0.1} className="mt-12">
          <ul className="grid gap-6 sm:grid-cols-2">
            {contactMethods.map((method) => (
              <li key={method.id}>
                <ContactMethodCard method={method} />
              </li>
            ))}
          </ul>
        </FadeIn>
      )}
    </Section>
  );
}
