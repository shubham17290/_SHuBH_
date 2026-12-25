import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

import {
  buildSitemapXml,
  getSitemapRoutes,
  normalizeSiteUrl,
  withSitemapEntry,
} from './src/lib/sitemap';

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

/**
 * Writes dist/sitemap.xml and appends a Sitemap line to dist/robots.txt
 * after the bundle is on disk — but only when VITE_SITE_URL is set
 * (the production origin). Without a configured domain nothing is
 * emitted: a sitemap full of invented URLs would be worse than none.
 * Routes come from the central registry (src/app/routes.ts), so the
 * sitemap cannot drift from the router.
 */
function sitemapAndRobots(): Plugin {
  return {
    name: 'sitemap-and-robots',
    apply: 'build',
    closeBundle() {
      const siteUrl = normalizeSiteUrl(process.env['VITE_SITE_URL']);
      if (!siteUrl) {
        console.log(
          '[sitemap] VITE_SITE_URL not set — skipping sitemap.xml/robots.txt Sitemap line',
        );
        return;
      }

      const distDir = fileURLToPath(new URL('./dist', import.meta.url));
      writeFileSync(resolve(distDir, 'sitemap.xml'), buildSitemapXml(siteUrl));

      const robotsPath = resolve(distDir, 'robots.txt');
      if (existsSync(robotsPath)) {
        writeFileSync(robotsPath, withSitemapEntry(readFileSync(robotsPath, 'utf8'), siteUrl));
      }

      console.log(
        `[sitemap] wrote sitemap.xml (${getSitemapRoutes().length} routes) and robots.txt Sitemap line for ${siteUrl}`,
      );
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sitemapAndRobots()],
  build: {
    // Vite inlines assets below 4 kB as data: URLs. A handful of tiny
    // Fontsource subsets qualify, and the production CSP (font-src 'self')
    // blocks data: fonts — keep every font as a hashed asset file instead.
    assetsInlineLimit: (filePath) =>
      /\.(?:woff2?|ttf|otf|eot)$/i.test(filePath) ? false : undefined,
  },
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
