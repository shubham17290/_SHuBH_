import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';

interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Application-wide providers, composed in one place.
 *
 * Currently this provides routing context only. Future cross-cutting
 * providers (if a phase genuinely needs one) are added here — inside
 * this boundary — rather than being sprinkled through main.tsx or App.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return <BrowserRouter>{children}</BrowserRouter>;
}
