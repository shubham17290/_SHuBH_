/**
 * Canonical site origin — the single source of truth for every
 * absolute URL emitted by the app (canonical link, og:url, og:image).
 *
 * Set `VITE_SITE_URL` at build time once the production domain exists
 * (Vercel project settings → Environment Variables, e.g.
 * `https://shubham-portfolio.vercel.app`), then redeploy. While it is
 * unset, absolute-URL metadata is simply not emitted — never pointing
 * at an invented domain. No trailing slash is stored.
 */
export const SITE_URL: string = (import.meta.env['VITE_SITE_URL'] ?? '')
  .trim()
  .replace(/\/+$/, '');

/** Absolute URL for a site path, or null while no site URL is configured. */
export function absoluteSiteUrl(path: string): string | null {
  if (!SITE_URL) {
    return null;
  }
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}
