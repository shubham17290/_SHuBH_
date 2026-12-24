import { MotionConfig } from 'framer-motion';

import { GithubHeaderSection } from '../sections/github/GithubHeaderSection';
import { RepositoryShowcaseSection } from '../sections/github/RepositoryShowcaseSection';

/** GitHub page (Phase 09): verified profile header + registry-derived showcase. */
export function GithubPage() {
  return (
    <MotionConfig reducedMotion="user">
      <GithubHeaderSection />
      <RepositoryShowcaseSection />
    </MotionConfig>
  );
}
