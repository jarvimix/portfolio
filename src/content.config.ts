import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Each project is one Markdown file with frontmatter only. Featured projects
// (full-width sections) use problem/built/results/next; compact ones use
// brief/result. Facts come from 03_Projektit.md in the vault.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    period: z.string(),
    role: z.string(),
    /** Full-width section with a diagram; otherwise a compact block. */
    featured: z.boolean().default(false),
    order: z.number(),
    tools: z.array(z.string()),
    /** Public code link. Leave out for private repositories. */
    code: z.object({ label: z.string(), href: z.url() }).optional(),
    /** Shown instead of a link, e.g. "Private repository". */
    codeNote: z.string().optional(),
    /** Built-in diagram, see src/components/figures. */
    figure: z.enum(['obc-architecture', 'ground-station', 'cbct']).optional(),

    /** The problem in one sentence. */
    problem: z.string().optional(),
    /** Heading for the build points, e.g. "What I did" in a team project. */
    builtLabel: z.string().default('What I built'),
    /** Three short points. */
    built: z.array(z.string()).optional(),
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
