import { ROUTES } from '../app/routes';

/**
 * Sitemap/robots helpers (pure, unit-tested). The build writes
 * dist/sitemap.xml and patches dist/robots.txt via the Vite plugin in
 * vite.config.ts — only when VITE_SITE_URL is configured, so no
 * invented domain is ever published.
 */

/** Routes that must not appear in the sitemap (the 404 catch-all). */
const SITEMAP_EXCLUDED_ROUTES: readonly string[] = [ROUTES.notFound];

/** Every real route, derived from the central registry — never duplicated here. */
export function getSitemapRoutes(): readonly string[] {
  return Object.values(ROUTES).filter(
    (route) => !SITEMAP_EXCLUDED_ROUTES.includes(route),
  );
}

/** Trim whitespace and trailing slashes; '' when unset/blank. */
export function normalizeSiteUrl(value: string | undefined): string {
  return (value ?? '').trim().replace(/\/+$/, '');
}

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * sitemap.xml for the given origin and routes. Returns '' when no
 * site URL is configured (the caller then skips writing the file).
 */
export function buildSitemapXml(
  siteUrl: string,
  routes: readonly string[] = getSitemapRoutes(),
): string {
  const origin = normalizeSiteUrl(siteUrl);
  if (!origin) {
    return '';
  }

  const urls = routes.map((route) => {
    const normalized = route === '/' ? '/' : `/${route.replace(/^\/+/, '')}`;
    return `  <url><loc>${escapeXml(`${origin}${normalized}`)}</loc></url>`;
  });

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

/**
 * Append a Sitemap line to robots.txt (idempotent) for the given
 * origin; returns the content unchanged when no site URL is set.
 */
export function withSitemapEntry(robotsTxt: string, siteUrl: string): string {
  const origin = normalizeSiteUrl(siteUrl);
  if (!origin || /^Sitemap:\s/m.test(robotsTxt)) {
    return robotsTxt;
  }
  const base = robotsTxt.endsWith('\n') ? robotsTxt : `${robotsTxt}\n`;
  return `${base}Sitemap: ${escapeXml(origin)}/sitemap.xml\n`;
}
