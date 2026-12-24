import { MotionConfig } from 'framer-motion';

import { EducationSection } from '../sections/about/EducationSection';
import { ExperienceHeaderSection } from '../sections/experience/ExperienceHeaderSection';
import { ExperienceTimelineSection } from '../sections/experience/ExperienceTimelineSection';

/**
 * Experience page (Phase 08) — combined Experience & Education route
 * (there is no separate /education route in the architecture).
 * Education reuses the single About-page EducationSection component
 * and registry verbatim, so content and rendering exist exactly once.
 */
export function ExperiencePage() {
  return (
    <MotionConfig reducedMotion="user">
      <ExperienceHeaderSection />
      <ExperienceTimelineSection />
      <EducationSection />
    </MotionConfig>
  );
}
