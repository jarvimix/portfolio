import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** One-line summary under the title on the project page. */
    summary: z.string(),
    /** One line on the front-page card (featured projects only). */
    cardLine: z.string().optional(),
    /** One line and meta on the Projects page list. */
    listLine: z.string(),
    listMeta: z.string(),
    /** Short numbers or specs on the card, e.g. "133 tests". */
    metrics: z.array(z.string()).default([]),
    /** Tags on the card. */
    tags: z.array(z.string()),
    /** Tools on the project page. */
    tools: z.array(z.string()),
    period: z.string(),
    role: z.string(),
    status: z.enum(['in-progress', 'completed']),
    group: z.enum(['flight-embedded', 'data-image', 'product']),
    featured: z.boolean().default(false),
    order: z.number(),
    /** Public code link. Leave out for private repositories. */
    code: z.object({ label: z.string(), href: z.url() }).optional(),
    codeNote: z.string().optional(),
    /** Built-in figure (inline SVG component), see src/components/figures. */
    figure: z.enum(['obc-architecture']).optional(),
    figureCaption: z.string().optional(),
    /** Typographic card cover when there is no figure or photo yet. */
    cover: z.string().optional(),
  }),
});

export const collections = { projects };
