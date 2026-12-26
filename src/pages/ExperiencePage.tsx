import { MotionConfig } from 'framer-motion';

import { EducationSection } from '../sections/about/EducationSection';
import { CertificationsSection } from '../sections/experience/CertificationsSection';
import { ExperienceHeaderSection } from '../sections/experience/ExperienceHeaderSection';
import { ExperienceTimelineSection } from '../sections/experience/ExperienceTimelineSection';

/**
 * Experience page — combined Experience, Education & Certifications route.
 */
export function ExperiencePage() {
  return (
    <MotionConfig reducedMotion="user">
      <ExperienceHeaderSection />
      <ExperienceTimelineSection />
      <EducationSection />
      <CertificationsSection />
    </MotionConfig>
  );
}
