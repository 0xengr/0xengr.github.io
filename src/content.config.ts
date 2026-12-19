import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(true),
});

const blogs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blogs' }),
  schema: articleSchema,
});

const drafts = defineCollection({
  loader: glob({
    pattern: '*/article.mdx',
    base: './drafts',
    generateId: ({ entry }) => entry.split(/[/\\]/)[0] ?? entry,
  }),
  schema: articleSchema,
});

export const collections = { blogs, drafts };
