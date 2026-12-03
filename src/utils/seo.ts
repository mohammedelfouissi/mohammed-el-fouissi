const configuredBaseUrl = import.meta.env.VITE_BASE_URL?.trim();

export const SITE_URL = (configuredBaseUrl || 'https://mohammedelfouissi.com').replace(/\/+$/, '');
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const OG_IMAGE_WIDTH = '1200';
export const OG_IMAGE_HEIGHT = '630';

export type SupportedLanguage = 'fr' | 'en';

export function isSupportedLanguage(value: string | undefined): value is SupportedLanguage {
  return value === 'fr' || value === 'en';
}

export function normalizePath(path: string): string {
  const withoutQueryOrHash = path.split(/[?#]/)[0] || '/';
  const withLeadingSlash = withoutQueryOrHash.startsWith('/')
    ? withoutQueryOrHash
    : `/${withoutQueryOrHash}`;
  return withLeadingSlash === '/' ? '/' : withLeadingSlash.replace(/\/+$/, '');
}

export function stripLanguagePrefix(pathname: string): string {
  const stripped = pathname.replace(/^\/(fr|en)(?=\/|$)/, '');
  return stripped || '/';
}

export function buildLanguageUrl(lang: SupportedLanguage, path = '/'): string {
  const normalized = normalizePath(path);
  return `${SITE_URL}/${lang}${normalized === '/' ? '' : normalized}`;
}

export function buildCanonical(lang: SupportedLanguage, path = '/'): string {
  return buildLanguageUrl(lang, path);
}

export function getAlternateLinks(path: string): Array<{ hreflang: string; href: string }> {
  return [
    { hreflang: 'fr', href: buildLanguageUrl('fr', path) },
    { hreflang: 'en', href: buildLanguageUrl('en', path) },
    { hreflang: 'x-default', href: buildLanguageUrl('fr', path) },
  ];
}

export function getOgLocale(lang: SupportedLanguage): string {
  return lang === 'fr' ? 'fr_FR' : 'en_US';
}

export function getAlternateOgLocale(lang: SupportedLanguage): string {
  return lang === 'fr' ? 'en_US' : 'fr_FR';
}
