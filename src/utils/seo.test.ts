import { describe, expect, it } from 'vitest';
import {
  buildCanonical,
  buildLanguageUrl,
  getAlternateLinks,
  getOgLocale,
  normalizePath,
  stripLanguagePrefix,
} from './seo';

describe('SEO URL helpers', () => {
  it('does not create double slashes for nested paths', () => {
    expect(buildCanonical('fr', '/projects/agricultural-assistant')).toBe(
      'https://mohammedelfouissi.com/fr/projects/agricultural-assistant'
    );
  });

  it('normalizes paths with trailing slashes and query strings', () => {
    expect(normalizePath('projects/text-to-sql/?ref=home')).toBe('/projects/text-to-sql');
    expect(normalizePath('/')).toBe('/');
  });

  it('strips a language prefix only at the start of the path', () => {
    expect(stripLanguagePrefix('/en/projects/text-to-sql')).toBe('/projects/text-to-sql');
    expect(stripLanguagePrefix('/fr')).toBe('/');
    expect(stripLanguagePrefix('/projects/fr')).toBe('/projects/fr');
  });

  it('builds language URLs and alternates with x-default', () => {
    expect(buildLanguageUrl('en', '/')).toBe('https://mohammedelfouissi.com/en');
    expect(getAlternateLinks('/projects/text-to-sql')).toEqual([
      { hreflang: 'fr', href: 'https://mohammedelfouissi.com/fr/projects/text-to-sql' },
      { hreflang: 'en', href: 'https://mohammedelfouissi.com/en/projects/text-to-sql' },
      { hreflang: 'x-default', href: 'https://mohammedelfouissi.com/fr/projects/text-to-sql' },
    ]);
  });

  it('maps locales correctly', () => {
    expect(getOgLocale('fr')).toBe('fr_FR');
    expect(getOgLocale('en')).toBe('en_US');
  });
});
