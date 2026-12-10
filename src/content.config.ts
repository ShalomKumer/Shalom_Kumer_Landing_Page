import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per system, per language: projects/<locale>/<slug>.md
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.md' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      order: z.number(),
      year: z.number().optional(),
      role: z.string().optional(),
      client: z.string().optional(),
      stack: z.array(z.string()).default([]),
      demoUrl: z.url().optional(),
      cover: image().optional(),
      video: z.string().optional(),
      // true while the entry is sample content, not a real system
      sample: z.boolean().default(false),
    }),
});

// Legal and accessibility pages: legal/<locale>/<slug>.md
const legal = defineCollection({
  loader: glob({ base: './src/content/legal', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.coerce.date(),
  }),
});

export const collections = { projects, legal };
