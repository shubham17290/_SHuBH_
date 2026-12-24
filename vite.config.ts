import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

/**
 * Development-server network posture (Phase 01.1 hardening):
 *
 * - Binds to `localhost` by default so the dev server is not exposed on
 *   the LAN. Set `DEV_SERVER_HOST=0.0.0.0` only when the dev environment
 *   genuinely requires external/reverse-proxied access (e.g. a sandbox
 *   preview tunnel).
 * - Accepts only explicit, trusted hostnames. Accept-any-host mode
 *   (accept any Host header) must never be used here: add exact
 *   hostnames one by one via comma-separated `DEV_ALLOWED_HOSTS`, e.g.
 *   `DEV_ALLOWED_HOSTS=preview.example.com npm run dev`.
 *   No wildcards are granted by default.
 */
const LOCAL_ALLOWED_HOSTS: readonly string[] = ['localhost', '127.0.0.1', '::1'];

function getAllowedHosts(): string[] {
  const extraHosts = (process.env['DEV_ALLOWED_HOSTS'] ?? '')
    .split(',')
    .map((host) => host.trim())
    .filter((host) => host.length > 0);

  return [...new Set([...LOCAL_ALLOWED_HOSTS, ...extraHosts])];
}

const devHost = process.env['DEV_SERVER_HOST']?.trim() || 'localhost';
const allowedHosts = getAllowedHosts();

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: devHost,
    port: 5173,
    allowedHosts,
  },
  preview: {
    host: devHost,
    port: 4173,
    allowedHosts,
  },
});
