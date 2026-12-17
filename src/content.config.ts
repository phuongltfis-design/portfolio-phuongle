import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Mỗi dự án = 1 file Markdown trong src/content/projects/ */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      year: z.number(),
      role: z.string(),
      tools: z.array(z.string()).default([]),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      order: z.number().default(99),
      featured: z.boolean().default(true),
      /** private = hiện icon khóa khi hover; public = icon mắt */
      access: z.enum(['public', 'private']).default('public'),
      placeholder: z.boolean().default(false),
    }),
});

export const collections = { projects };
