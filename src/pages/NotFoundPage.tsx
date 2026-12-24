import { PagePlaceholder } from '../components/common/PagePlaceholder';

/**
 * Catch-all route (Phase 03): rendered for any unmatched URL.
 * Deliberately basic — a designed 404 treatment can come with the
 * page-design phases.
 */
export function NotFoundPage() {
  return (
    <PagePlaceholder
      eyebrow="Error 404"
      title="Page not found"
      description="The page you requested does not exist. It may have moved, or the address may be incorrect."
    />
  );
}
