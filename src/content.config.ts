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
    figure: z.enum(['obc-architecture', 'ground-station', 'cbct']).optional(),
    figureCaption: z.string().optional(),
    /** Typographic card cover when there is no figure or photo yet. */
    cover: z.string().optional(),

    // One-page layout. Featured projects use problem/built/results/next;
    // compact ones use brief/result.
    /** The problem in one sentence. */
    problem: z.string().optional(),
    /** Three short points: what I built. */
    built: z.array(z.string()).optional(),
    /** Heading for those points, e.g. "What I did" in a team project. */
    builtLabel: z.string().default('What I built'),
    /** Result row: number or short fact, and what it means. */
    results: z.array(z.object({ value: z.string(), label: z.string() })).optional(),
    /** One line under the result row, e.g. when results are still pending. */
    resultsNote: z.string().optional(),
    /** What's next, a few short points. */
    next: z.array(z.string()).optional(),
    /** Compact projects: two or three lines. */
    brief: z.string().optional(),
    /** Compact projects: the result in one line. */
    result: z.string().optional(),
  }),
});

export const collections = { projects };
