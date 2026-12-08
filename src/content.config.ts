import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { TOPICS } from './site';

// Every Markdown file in src/content/posts is one post.
// The "frontmatter" (the block between --- lines at the top) must match this shape.
// Allowed topics come from the TOPICS list in src/site.ts.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topic: z.enum(TOPICS),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
