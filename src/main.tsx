import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

import App from './app/App';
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
