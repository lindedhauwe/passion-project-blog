import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { OLR_CODES, PHASES, POST_TYPES } from './consts';

const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/[^_]*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    phase: z.enum(PHASES),
    type: z.enum(Object.keys(POST_TYPES) as [keyof typeof POST_TYPES]),
    olr: z.array(z.enum(OLR_CODES)).default([]),
    /** Optionele video bovenaan de post, pad vanaf /public (bv. /videos/test.mp4) */
    cover: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const statement = defineCollection({
  loader: glob({ base: './src/content/statement', pattern: '**/[^_]*.md' }),
  schema: z.object({
    version: z.number(),
    label: z.string(),
    date: z.coerce.date().optional(),
    projectDescription: z.string().default(''),
    coreStatement: z.string().default(''),
    researchField: z.string().default(''),
    deliverables: z.array(z.string()).default([]),
  }),
});

export const collections = { posts, statement };
