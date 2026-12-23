import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    publishedAt: z.coerce.date().optional(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    category: z.enum(['ai', 'network', 'technology', 'learning', 'life', 'notes', 'games', 'travel', 'finance', 'personal-finance', 'investing']).optional(),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    series: z.string().optional(),
    seriesOrder: z.number().int().positive().optional(),
    level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
    sourceType: z.enum(['tested', 'official-docs', 'conceptual', 'mixed']).optional(),
    verifiedAt: z.coerce.date().optional(),
    testEnv: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
