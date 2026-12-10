import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/types';
import { blogPostHref } from '../i18n/utils';

export type BlogEntry = CollectionEntry<'blog'>;

export interface BlogItem {
  entry: BlogEntry;
  slug: string;
  /** Language the post is written in (differs from the page language for a fallback). */
  postLang: Locale;
  /** True when the page language has no copy and the English one is shown. */
  fallback: boolean;
  href: string;
  minutes: number;
}

/** `en/os-5-1` → { lang: 'en', slug: 'os-5-1' } */
export function splitId(id: string): { lang: Locale; slug: string } {
  const [lang, ...rest] = id.split('/');
  return { lang: lang as Locale, slug: rest.join('/') };
}

export function readingMinutes(body: string | undefined): number {
  const words = (body ?? '').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

async function publishedEntries(): Promise<BlogEntry[]> {
  return getCollection('blog', ({ data }) => !data.draft);
}

/** Posts for a page language, newest first; missing translations fall back to English. */
export async function getBlogItems(lang: Locale): Promise<BlogItem[]> {
  const entries = await publishedEntries();
  const bySlug = new Map<string, Partial<Record<Locale, BlogEntry>>>();
  for (const entry of entries) {
    const { lang: l, slug } = splitId(entry.id);
    bySlug.set(slug, { ...bySlug.get(slug), [l]: entry });
  }

  const items: BlogItem[] = [];
  for (const [slug, versions] of bySlug) {
    const own = versions[lang];
    const entry = own ?? versions.en;
    if (!entry) continue;
    const postLang: Locale = own ? lang : 'en';
    items.push({
      entry,
      slug,
      postLang,
      fallback: !own,
      href: blogPostHref(postLang, slug),
      minutes: readingMinutes(entry.body),
    });
  }
  return items.sort((a, b) => b.entry.data.date.getTime() - a.entry.data.date.getTime());
}

/** Posts written in exactly this language — the pages generated under its route. */
export async function getEntriesIn(lang: Locale): Promise<BlogEntry[]> {
  const entries = await publishedEntries();
  return entries.filter((e) => splitId(e.id).lang === lang);
}

const dateLocales: Record<Locale, string> = {
  en: 'en-GB',
  ru: 'ru-RU',
  uk: 'uk-UA',
  de: 'de-DE',
  es: 'es-ES',
  fr: 'fr-FR',
  ar: 'ar',
  zh: 'zh-CN',
  pl: 'pl-PL',
};

export function formatDate(date: Date, lang: Locale): string {
  return new Intl.DateTimeFormat(dateLocales[lang], { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
}
