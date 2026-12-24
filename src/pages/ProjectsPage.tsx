import { MotionConfig } from 'framer-motion';

import { ProjectExplorerSection } from '../sections/projects/ProjectExplorerSection';
import { ProjectsHeaderSection } from '../sections/projects/ProjectsHeaderSection';

/**
 * Projects page (Phase 07) — composition only.
 * Editorial header followed by the registry-driven, filterable
 * project explorer (with designed empty states while unpopulated).
 */
export function ProjectsPage() {
  return (
    <MotionConfig reducedMotion="user">
      <ProjectsHeaderSection />
      <ProjectExplorerSection />
    </MotionConfig>
  );
}
