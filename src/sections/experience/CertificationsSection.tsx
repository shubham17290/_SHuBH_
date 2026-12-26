import { Award } from 'lucide-react';

import { PageSectionHeading } from '../../components/common/PageSectionHeading';
import { Section } from '../../components/layout/Section';
import { Badge } from '../../components/ui/Badge';
import { Card } from '../../components/ui/Card';
import { certifications } from '../../data/certifications';
import { FadeIn } from '../home/FadeIn';

/**
 * Verified Certifications & Training section rendered from the typed
 * certifications registry.
 */
export function CertificationsSection() {
  return (
    <Section
      spacing="md"
      containerSize="lg"
      aria-labelledby="certifications-heading"
    >
      <FadeIn>
        <PageSectionHeading
          eyebrow="03 — Certifications & Training"
          title="Certifications & coursework"
          headingId="certifications-heading"
          description="Verified credentials and structured programs."
        />
      </FadeIn>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2">
        {certifications.map((cert, index) => (
          <li key={cert.id}>
            <FadeIn delay={index * 0.05} className="h-full">
              <Card variant="default" padding="lg" className="flex h-full flex-col">
                <div className="flex items-start justify-between gap-4">
                  <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-card text-accent">
                    <Award aria-hidden="true" className="size-4" />
                  </span>
                  <Badge
                    variant={cert.status === 'completed' ? 'accent' : 'outline'}
                    size="sm"
                  >
                    {cert.status === 'in-progress'
                      ? 'In Progress'
                      : cert.year ?? 'Completed'}
                  </Badge>
                </div>
                <h3 className="mt-5 text-h4">{cert.title}</h3>
                <p className="mt-1 font-semibold text-accent">{cert.issuer}</p>
                {cert.detail && (
                  <p className="mt-3 text-body-sm text-foreground-secondary">
                    {cert.detail}
                  </p>
                )}
              </Card>
            </FadeIn>
          </li>
        ))}
      </ul>
    </Section>
  );
}
