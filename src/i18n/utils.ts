import type { Locale } from './types';

/**
 * Prefix BASE_URL so links work both on dev (base = '/')
 * and on GitHub Pages project sites (base = '/repo-name/').
 * import.meta.env.BASE_URL always has a trailing slash.
 */
function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}

/** Base path: `` for English (default), `/ru`, `/de`, `/uk`, etc. for localized routes. */
export function pathPrefix(lang: Locale): string {
  return lang === 'en' ? '' : `/${lang}`;
}

/** In-page anchor targets for the current language route. */
export function anchorHref(lang: Locale, href: string): string {
  if (!href || href === '#') return '#';
  const id = href.startsWith('#') ? href.slice(1) : href;
  const path = lang === 'en' ? `/#${id}` : `/${lang}/#${id}`;
  return withBase(path);
}

export function homeHref(lang: Locale): string {
  const path = lang === 'en' ? '/' : `/${lang}/`;
  return withBase(path);
}

/** Language code used in `public/screens/{id}_{code}_{theme}.png` file names. */
export function screenLang(lang: Locale): string {
  if (lang === 'uk') return 'ua';
  // The app has no Polish interface yet: Polish pages show the English screenshots.
  if (lang === 'pl') return 'en';
  return lang;
}

/** Light/dark screenshot URLs for one screen of the app in the page language. */
export function screenSrc(id: string, lang: Locale): { light: string; dark: string } {
  const base = `${import.meta.env.BASE_URL}screens/${id}_${screenLang(lang)}`;
  return { light: `${base}_light.png`, dark: `${base}_dark.png` };
}

/** Blog index for the language route: `/blog/`, `/ru/blog/`, … */
export function blogHref(lang: Locale): string {
  return withBase(lang === 'en' ? '/blog/' : `/${lang}/blog/`);
}

/** One blog post in the language it is written in. */
export function blogPostHref(lang: Locale, slug: string): string {
  return withBase(lang === 'en' ? `/blog/${slug}/` : `/${lang}/blog/${slug}/`);
}

export type LegalDoc = 'privacy' | 'terms';

/** Privacy Policy / Terms of Use / Impressum for the language route: `/privacy/`, `/ru/terms/`, `/de/impressum/`, … */
export function legalHref(lang: Locale, doc: LegalDoc | 'impressum'): string {
  return withBase(lang === 'en' ? `/${doc}/` : `/${lang}/${doc}/`);
}

/** Comparison overview or one comparison for the language route: `/compare/`, `/de/compare/ignition/`, … */
export function compareHref(lang: Locale, slug?: string): string {
  const prefix = lang === 'en' ? '' : `/${lang}`;
  return withBase(slug ? `${prefix}/compare/${slug}/` : `${prefix}/compare/`);
}
