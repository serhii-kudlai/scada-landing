import { getCollection } from 'astro:content';
import { locales, type Locale } from '../i18n/types';
import { blogHref, blogPostHref, homeHref, legalHref, type LegalDoc } from '../i18n/utils';
import { splitId } from './blog';

export interface Alternate {
  lang: Locale;
  href: string;
}

export const allLocales: Locale[] = ['en', ...locales];

export const homeAlternates = (): Alternate[] => allLocales.map((lang) => ({ lang, href: homeHref(lang) }));
export const blogAlternates = (): Alternate[] => allLocales.map((lang) => ({ lang, href: blogHref(lang) }));
export const impressumAlternates = (): Alternate[] => allLocales.map((lang) => ({ lang, href: legalHref(lang, 'impressum') }));

/** Only languages with their own translation of the document. */
export async function legalAlternates(doc: LegalDoc): Promise<Alternate[]> {
  const entries = await getCollection('legal');
  return entries
    .map((e) => splitId(e.id))
    .filter((e) => e.slug === doc)
    .map(({ lang }) => ({ lang, href: legalHref(lang, doc) }));
}

/** Languages the blog post is written in. */
export async function postAlternates(slug: string): Promise<Alternate[]> {
  const entries = await getCollection('blog', ({ data }) => !data.draft);
  return entries
    .map((e) => splitId(e.id))
    .filter((e) => e.slug === slug)
    .map(({ lang }) => ({ lang, href: blogPostHref(lang, slug) }));
}

/** Organization + SoftwareApplication for the home page. */
export function productJsonLd(description: string): Record<string, unknown>[] {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'OBJECTSCADA',
      url: 'https://objectscada.site/',
      logo: 'https://objectscada.site/logo-mark.svg',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'OBJECTSCADA',
      applicationCategory: 'BusinessApplication',
      applicationSubCategory: 'SCADA / HMI',
      operatingSystem: 'Linux, Windows Server (Docker); browser-based clients',
      description,
      url: 'https://objectscada.site/',
    },
  ];
}
