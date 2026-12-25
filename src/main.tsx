import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './app/App';

// Self-hosted fonts (Fontsource) — no third-party font CDN: faster
// first paint (no extra origin connection), no privacy leak, and the
// CSP can keep style-src/font-src on 'self' only. Fraunces loads via
// the variable "standard" file (opsz + wght axes) so browser optical
// sizing keeps working exactly as with the previous Google Fonts URL.
import '@fontsource-variable/fraunces/standard.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import '@fontsource/inter/600.css';
import '@fontsource/jetbrains-mono/400.css';
import '@fontsource/jetbrains-mono/600.css';

import './styles/tokens.css';
import './index.css';
import './styles/backgrounds.css';

/**
 * Application initialization only (Phase 03): mount the app and load
 * global styles. Providers, routing, layout, and pages are composed
 * by app/App.tsx and its layer — nothing else belongs here.
 */
const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element with id "root" was not found in the document.');
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
