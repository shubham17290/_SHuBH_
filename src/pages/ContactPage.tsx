import { MotionConfig } from 'framer-motion';

import { ContactHeaderSection } from '../sections/contact/ContactHeaderSection';
import { ContactMethodsSection } from '../sections/contact/ContactMethodsSection';

/**
 * Contact page (Phase 10) — verified direct channels only.
 * This frontend-only site has no contact form: nothing simulates
 * submission. Methods render exclusively from data/contact.ts.
 */
export function ContactPage() {
  return (
    <MotionConfig reducedMotion="user">
      <ContactHeaderSection />
      <ContactMethodsSection />
    </MotionConfig>
  );
}
