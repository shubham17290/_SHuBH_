import { MotionConfig } from 'framer-motion';

import { ClosingCtaSection } from '../sections/home/ClosingCtaSection';
import { FeaturedProjectsSection } from '../sections/home/FeaturedProjectsSection';
import { HeroSection } from '../sections/home/HeroSection';
import { PhilosophySection } from '../sections/home/PhilosophySection';
import { TechnicalInterestsSection } from '../sections/home/TechnicalInterestsSection';

/**
 * Home page (Phase 05) — composition only.
 * All content and layout live in sections/home/*; page sections for
 * other routes remain placeholders. MotionConfig reducedMotion="user"
 * plus FadeIn's useReducedMotion guarantee stillness for motion-sensitive
 * visitors at both the framework and component level.
 */
export function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <HeroSection />
      <PhilosophySection />
      <FeaturedProjectsSection />
      <TechnicalInterestsSection />
      <ClosingCtaSection />
    </MotionConfig>
  );
}
