import { AppProviders } from './providers/AppProviders';
import { AppRouter } from './router';

/**
 * Application composition root (Phase 03).
 *
 * Initialization (main.tsx) mounts this component; it only composes
 * providers and routing. Layout, pages, and design-system concerns
 * live in their own layers and are assembled by the router.
 */
function App() {
  return (
    <AppProviders>
      <AppRouter />
    </AppProviders>
  );
}

export default App;
