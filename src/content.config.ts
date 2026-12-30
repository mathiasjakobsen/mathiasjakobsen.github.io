import { defineCollection, reference } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const cases = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/cases' }),
  schema: ({ image }) => z.object({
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
    // Shown as a large card on /cases/. Cases without it end up in the archive
    featured: z
      .object({
        logo: z.object({ src: z.string(), width: z.number(), height: z.number() }),
        teaser: z.string(),
      })
      .optional(),
    screens: z
      .array(z.object({ device: z.enum(['desktop', 'mobile']), image: image(), alt: z.string(), caption: z.string() }))
      .default([]),
  }),
});

const item = z.object({ title: z.string(), text: z.string() });

// The file name is the URL: src/content/ydelser/integrationer.yaml -> /integrationer/
const ydelser = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/ydelser' }),
  schema: z.object({
    order: z.number(),
    name: z.string(),
    heading: z.string(),
    description: z.string(),
    intro: z.string(),
    symptoms: z.array(z.string()).min(3),
    offerings: z.array(item).min(3),
    process: z.array(item).min(3),
    honest: item,
    proof: z.object({ title: z.string(), text: z.string(), cases: z.array(reference('cases')).default([]) }),
    tags: z.array(z.string()),
  }),
});

export const collections = { cases, ydelser };
