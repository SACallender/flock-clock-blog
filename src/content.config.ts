import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    group: z.enum(['fruits', 'grains']),
    excerpt: z.string(),
    question: z.string(),
    answer: z.string(),
    related: z.array(z.string()),
    affiliateSearch: z.string(),
  }),
});

export const collections = { posts };
