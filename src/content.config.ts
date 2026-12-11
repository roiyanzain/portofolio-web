import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.string(),
    platform: z.string(),
    role: z.string(),
    team: z.string().optional(),
    year: z.string(),
    duration: z.string().optional(),
    stack: z.array(z.string()).default([]),
    outcome: z.string(),
    order: z.number().default(0),
    sample: z.boolean().default(false),
    links: z
      .array(z.object({ label: z.string(), href: z.string() }))
      .default([]),
  }),
});

export const collections = { work };
