import { MotionConfig } from 'framer-motion';

import { AboutIntroSection } from '../sections/about/AboutIntroSection';
import { EducationSection } from '../sections/about/EducationSection';
import { MindsetSection } from '../sections/about/MindsetSection';
import { PersonalDevelopmentSection } from '../sections/about/PersonalDevelopmentSection';

/**
 * About page (Phase 06) — composition only.
 * Sections: introduction → engineering mindset → education →
 * personal development, all under reduced-motion-safe entrances.
 */
export function AboutPage() {
  return (
    <MotionConfig reducedMotion="user">
      <AboutIntroSection />
      <MindsetSection />
      <EducationSection />
      <PersonalDevelopmentSection />
    </MotionConfig>
  );
}
