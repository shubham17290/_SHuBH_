import { MotionConfig } from 'framer-motion';

import { SkillCategoriesSection } from '../sections/skills/SkillCategoriesSection';
import { SkillsHeaderSection } from '../sections/skills/SkillsHeaderSection';

/**
 * Skills page (Phase 06) — composition only.
 * Header contract (names-only honesty) followed by the registry-driven
 * categorised presentation (or its designed empty state).
 */
export function SkillsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <SkillsHeaderSection />
      <SkillCategoriesSection />
    </MotionConfig>
  );
}
