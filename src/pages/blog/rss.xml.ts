import type { APIRoute } from 'astro';
import { getBlogItems } from '../../lib/blog';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** RSS feed of the English blog: release notes and articles. */
export const GET: APIRoute = async ({ site }) => {
  const origin = (site?.toString() ?? '/').replace(/\/$/, '');
  const items = await getBlogItems('en');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
<title>OBJECTSCADA Blog</title>
<link>${origin}/blog/</link>
<description>Release notes, how-tos and notes from real projects.</description>
<language>en</language>
${items
  .map(
    ({ entry, href }) => `<item>
<title>${esc(entry.data.title)}</title>
<link>${origin}${href}</link>
<guid>${origin}${href}</guid>
<pubDate>${entry.data.date.toUTCString()}</pubDate>
<description>${esc(entry.data.description)}</description>
</item>`,
  )
  .join('\n')}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
