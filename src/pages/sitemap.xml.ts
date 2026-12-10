import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { localeHtmlLang } from '../i18n/types';
import { compareHref } from '../i18n/utils';
import { compareAlternates } from '../lib/compare';
import { splitId } from '../lib/blog';
import { allLocales, blogAlternates, homeAlternates, impressumAlternates, legalAlternates, postAlternates, type Alternate } from '../lib/seo';

/**
 * Sitemap with hreflang alternates. Pages that only fall back to English
 * (untranslated legal pages) are left out: their canonical is the English page.
 */
export const GET: APIRoute = async ({ site }) => {
  const abs = (path: string) => new URL(path, site).href;
  const groups: Alternate[][] = [homeAlternates(), blogAlternates()];

  const posts = await getCollection('blog', ({ data }) => !data.draft);
  for (const slug of new Set(posts.map((p) => splitId(p.id).slug))) groups.push(await postAlternates(slug));
  for (const doc of ['privacy', 'terms'] as const) groups.push(await legalAlternates(doc));
  groups.push(impressumAlternates());
  groups.push(allLocales.map((lang) => ({ lang, href: compareHref(lang) })));
  const compareSlugs = new Set((await getCollection('compare')).map((c) => splitId(c.id).slug));
  for (const slug of compareSlugs) groups.push(await compareAlternates(slug));

  const urls = groups.flatMap((group) =>
    group.map(
      (page) => `  <url>
    <loc>${abs(page.href)}</loc>
${group.map((a) => `    <xhtml:link rel="alternate" hreflang="${localeHtmlLang[a.lang]}" href="${abs(a.href)}"/>`).join('\n')}
  </url>`,
    ),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
