import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Every Markdown file in src/content/posts is one post.
// The "frontmatter" (the block between --- lines at the top) must match this shape.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    topic: z.enum(['Scrum', 'Kanban', 'Retrospectives', 'Coaching', 'Facilitation']),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
