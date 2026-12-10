import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Blog posts live in `src/content/blog/{lang}/{slug}.md`.
 * The same slug in several language folders is one post in several languages;
 * a locale without its own copy falls back to the English one.
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    category: z.enum(['update', 'article']),
    /** Screenshot id from `public/screens` (e.g. `trends`), shown as the cover. */
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

/** Privacy Policy and Terms of Use: `src/content/legal/{lang}/{privacy|terms}.md`. */
const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
  }),
});

/** Comparison pages: `src/content/compare/{lang}/{slug}.md`; a language without its own copy falls back to English. */
const compare = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/compare' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    competitor: z.string(),
    vendor: z.string(),
    /** One-line summary for the overview page. */
    summary: z.string(),
    order: z.number(),
  }),
});

export const collections = { blog, legal, compare };
