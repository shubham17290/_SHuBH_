import { Component, type ErrorInfo, type ReactNode } from 'react';

import { getButtonClassName } from '../components/ui/buttonStyles';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Vite content-hashes every lazy page chunk; after a new deploy, a
 * tab that still runs the old entry requests hashes that no longer
 * exist and the dynamic import fails. React surfaces that failure as
 * a render error, so without this boundary the visitor would be
 * stranded on the "Loading…" fallback forever (or, for any other
 * render error, on a blank page).
 */
function isStaleChunkError(error: Error): boolean {
  return /dynamically imported module|importing a module script failed/i.test(
    error.message,
  );
}

function handleReload() {
  window.location.reload();
}

/**
 * Top-level render-error boundary (last resort below React's own
 * handling): shows a human fallback instead of a blank page, and
 * detects the stale-deploy chunk case so a returning visitor can
 * recover with one click instead of a hard refresh.
 */
export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // Diagnostics only — the UI never depends on this.
    console.error('[ErrorBoundary]', error, info.componentStack);
  }

  override render() {
    const { error } = this.state;

    if (!error) {
      return this.props.children;
    }

    const isStaleChunk = isStaleChunkError(error);

    return (
      <section
        className="flex min-h-[60vh] items-center justify-center px-container-x py-16 text-center"
        role="alert"
      >
        <div className="max-w-xl">
          <p className="font-mono text-overline text-accent uppercase">
            {isStaleChunk ? 'Update available' : 'Something went wrong'}
          </p>
          <h1 className="mt-4 text-h2">
            {isStaleChunk
              ? 'This page was updated'
              : 'This page could not be displayed'}
          </h1>
          <p className="mt-4 text-body-lg text-foreground-secondary">
            {isStaleChunk
              ? 'A new version of the site was deployed while this page was open. Reload to continue with the latest version.'
              : 'An unexpected error interrupted this page. Reloading usually resolves it.'}
          </p>
          {!isStaleChunk && (
            <p className="mt-4 break-words font-mono text-caption text-foreground-secondary">
              {error.message}
            </p>
          )}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={handleReload}
              className={getButtonClassName('primary', 'md')}
            >
              Reload the page
            </button>
            <a href="/" className={getButtonClassName('outline', 'md')}>
              Back to home
            </a>
          </div>
        </div>
      </section>
    );
  }
}

