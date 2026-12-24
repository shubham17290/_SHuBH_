import { MotionConfig } from 'framer-motion';

import { JournalExplorerSection } from '../sections/journal/JournalExplorerSection';
import { JournalHeaderSection } from '../sections/journal/JournalHeaderSection';

/** Engineering Journal page (Phase 09): header + registry-driven entries. */
export function JournalPage() {
  return (
    <MotionConfig reducedMotion="user">
      <JournalHeaderSection />
      <JournalExplorerSection />
    </MotionConfig>
  );
}
