import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/types';
import { compareHref } from '../i18n/utils';
import { splitId } from './blog';
import type { Alternate } from './seo';

export type CompareEntry = CollectionEntry<'compare'>;

export interface CompareItem {
  entry: CompareEntry;
  slug: string;
  /** True when the language has no copy and the English page is used. */
  fallback: boolean;
  href: string;
}

/** Comparisons for a language, in display order; missing translations fall back to English. */
export async function getCompareItems(lang: Locale): Promise<CompareItem[]> {
  const entries = await getCollection('compare');
  const slugs = [...new Set(entries.map((e) => splitId(e.id).slug))];
  const find = (l: Locale, slug: string) => entries.find((e) => e.id === `${l}/${slug}`);
  return slugs
    .map((slug) => {
      const own = find(lang, slug);
      const entry = (own ?? find('en', slug))!;
      return { entry, slug, fallback: !own, href: compareHref(own ? lang : 'en', slug) };
    })
    .sort((a, b) => a.entry.data.order - b.entry.data.order);
}

/** Pages generated under a language route: only its own translations. */
export async function getCompareEntriesIn(lang: Locale): Promise<CompareEntry[]> {
  return (await getCollection('compare')).filter((e) => splitId(e.id).lang === lang);
}

/** Languages a comparison is written in. */
export async function compareAlternates(slug: string): Promise<Alternate[]> {
  return (await getCollection('compare'))
    .map((e) => splitId(e.id))
    .filter((e) => e.slug === slug)
    .map(({ lang }) => ({ lang, href: compareHref(lang, slug) }));
}
