import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file in src/content/projects/ = one project on the site.
// This schema validates every file: a missing or wrong field fails the build.
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      type: z.enum(['web-app', 'mobile-app', 'website', 'tool', 'game', 'bot', 'other']),
      // How screenshots are framed: a browser window or phone mockups.
      device: z.enum(['browser', 'phone']).default('browser'),
      status: z.enum(['live', 'wip', 'archived']).default('live'),
      year: z.number().int(),
      // Lower numbers show first.
      order: z.number().default(100),
      // Featured projects get the large layout.
      featured: z.boolean().default(false),
      cover: image(),
      coverAlt: z.string(),
      gallery: z.array(z.object({ src: image(), alt: z.string(), altEn: z.string().optional() })).default([]),
      tech: z.array(z.string()),
      highlights: z.array(z.string()).default([]),
      // Text for the fake address bar of the browser mockup (default: the live URL's host).
    displayUrl: z.string().optional(),
    links: z
        .object({
          live: z.string().url().optional(),
          repo: z.string().url().optional(),
          demo: z.string().url().optional(),
          download: z.string().url().optional(),
        })
        .default({}),
      // English version of the texts (the Spanish ones above are the default).
      en: z
        .object({
          summary: z.string(),
          coverAlt: z.string(),
          highlights: z.array(z.string()).default([]),
        })
        .optional(),
      // Optional per-project accent color (any CSS color).
      accent: z.string().optional(),
    }),
});

export const collections = { projects };
