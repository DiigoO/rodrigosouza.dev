import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const caseStudies = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/case-studies' }),
  schema: z.object({
    title: z.string(),
    summary: z.string().max(180),
    year: z.number().int().min(2000).max(2100).optional(),
    company: z.string(),
    role: z.string().optional(),
    stack: z.array(z.string()).min(1),
    readingMinutes: z.number().int().positive(),
    featured: z.boolean().default(false),
    order: z.number().int().optional(),
  }),
});

export const collections = {
  'case-studies': caseStudies,
};
