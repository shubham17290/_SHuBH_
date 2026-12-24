import { Section } from '../layout/Section';

interface PagePlaceholderProps {
  title: string;
  description?: string;
  eyebrow?: string;
}

/**
 * Minimal routed-page placeholder (Phase 03 architecture verification).
 *
 * Composes Phase 02 primitives (Section + typography tokens) so every
 * route demonstrably renders inside the design system. Page-specific
 * designs replace this component in their own phases — placeholders
 * carry no content beyond confirming the route exists.
 */
export function PagePlaceholder({
  title,
  description,
  eyebrow = 'Shubham Portfolio',
}: PagePlaceholderProps) {
  return (
    <Section spacing="lg" containerSize="lg">
      <div className="max-w-container-md">
        <p className="font-mono text-overline text-accent uppercase">{eyebrow}</p>
        <h1 className="mt-4 text-h1">{title}</h1>
        {description && (
          <p className="mt-4 text-body-lg text-foreground-secondary">{description}</p>
        )}
      </div>
    </Section>
  );
}
