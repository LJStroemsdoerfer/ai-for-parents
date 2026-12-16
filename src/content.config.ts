import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Inhalte liegen nach Sprache sortiert:
 *   src/content/blog/de/mein-artikel.md
 *   src/content/blog/en/my-article.md
 * Über `translationKey` werden Übersetzungen miteinander verknüpft
 * (für den Sprachumschalter). Ohne Key wird der Dateiname verglichen.
 */
const base = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  translationKey: z.string().optional(),
  draft: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/blog' }),
  schema: base,
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/projects' }),
  schema: base.extend({
    age: z.string(), // z. B. "6–10"
    duration: z.string(), // z. B. "45 min"
    difficulty: z.enum(['easy', 'medium', 'hard']).default('easy'),
    materials: z.array(z.string()).default([]),
  }),
});

export const collections = { blog, projects };
