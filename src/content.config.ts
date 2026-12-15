import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const cases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cases' }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    product: z.string(),
    client: z.string(),
    audience: z.string(),
    period: z.string(),
    role: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).min(2).max(4),
    tech: z.array(z.string()),
  }),
});

export const collections = { cases };
