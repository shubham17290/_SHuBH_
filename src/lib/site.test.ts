import { afterEach, describe, expect, it, vi } from 'vitest';

// The module reads import.meta.env at load time, so each test re-stubs
// the environment and re-imports it fresh.
afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe('site URL configuration', () => {
  it('builds absolute URLs when VITE_SITE_URL is set (trailing slash stripped)', async () => {
    vi.stubEnv('VITE_SITE_URL', 'https://example.com/');
    vi.resetModules();
    const { SITE_URL, absoluteSiteUrl } = await import('./site');

    expect(SITE_URL).toBe('https://example.com');
    expect(absoluteSiteUrl('/about')).toBe('https://example.com/about');
    expect(absoluteSiteUrl('/')).toBe('https://example.com/');
  });

  it('adds the leading slash for a path without one', async () => {
    vi.stubEnv('VITE_SITE_URL', 'https://example.com');
    vi.resetModules();
    const { absoluteSiteUrl } = await import('./site');

    expect(absoluteSiteUrl('about')).toBe('https://example.com/about');
  });

  it('emits nothing while VITE_SITE_URL is unset — never an invented domain', async () => {
    vi.stubEnv('VITE_SITE_URL', '');
    vi.resetModules();
    const { SITE_URL, absoluteSiteUrl } = await import('./site');

    expect(SITE_URL).toBe('');
    expect(absoluteSiteUrl('/about')).toBeNull();
  });
});
