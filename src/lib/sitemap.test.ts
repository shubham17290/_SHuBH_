import { describe, expect, it } from 'vitest';

import { ROUTES } from '../app/routes';
import {
  buildSitemapXml,
  getSitemapRoutes,
  normalizeSiteUrl,
  withSitemapEntry,
} from './sitemap';

describe('getSitemapRoutes', () => {
  it('derives every real route from the central registry, minus the 404 catch-all', () => {
    const routes = getSitemapRoutes();

    expect(routes).not.toContain(ROUTES.notFound);
    expect(routes).not.toContain('*');
    expect(routes).toContain(ROUTES.home);
    expect(routes).toContain(ROUTES.resume);
    expect(routes.every((route) => route.startsWith('/'))).toBe(true);
    expect(routes).toHaveLength(9);
  });
});

describe('normalizeSiteUrl', () => {
  it('trims whitespace and trailing slashes', () => {
    expect(normalizeSiteUrl(' https://example.com/// ')).toBe('https://example.com');
  });

  it('returns an empty string when unset or blank', () => {
    expect(normalizeSiteUrl(undefined)).toBe('');
    expect(normalizeSiteUrl('   ')).toBe('');
  });
});

describe('buildSitemapXml', () => {
  it('emits one absolute <loc> per route, keeping the bare root', () => {
    const xml = buildSitemapXml('https://example.com', ['/', '/about']);

    expect(xml).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
    expect(xml).toContain('<loc>https://example.com/</loc>');
    expect(xml).toContain('<loc>https://example.com/about</loc>');
    expect(xml.match(/<url>/g)).toHaveLength(2);
  });

  it('adds a leading slash to routes missing one', () => {
    const xml = buildSitemapXml('https://example.com', ['projects']);

    expect(xml).toContain('<loc>https://example.com/projects</loc>');
  });

  it('escapes XML-special characters in the origin', () => {
    const xml = buildSitemapXml('https://example.com/?a=1&b=2', ['/']);

    expect(xml).toContain('<loc>https://example.com/?a=1&amp;b=2/</loc>');
  });

  it('returns an empty string when no site URL is configured', () => {
    expect(buildSitemapXml('')).toBe('');
    expect(buildSitemapXml('   ')).toBe('');
  });
});

describe('withSitemapEntry', () => {
  const robots = 'User-agent: *\nAllow: /\n';

  it('appends the Sitemap line for the configured origin', () => {
    expect(withSitemapEntry(robots, 'https://example.com')).toBe(
      'User-agent: *\nAllow: /\nSitemap: https://example.com/sitemap.xml\n',
    );
  });

  it('is idempotent when a Sitemap line already exists', () => {
    const withSitemap = `${robots}Sitemap: https://already.example/sitemap.xml\n`;

    expect(withSitemapEntry(withSitemap, 'https://example.com')).toBe(withSitemap);
  });

  it('adds the missing trailing newline before appending', () => {
    expect(withSitemapEntry('User-agent: *\nAllow: /', 'https://example.com')).toBe(
      'User-agent: *\nAllow: /\nSitemap: https://example.com/sitemap.xml\n',
    );
  });

  it('returns content unchanged when no site URL is configured', () => {
    expect(withSitemapEntry(robots, '')).toBe(robots);
  });
});
