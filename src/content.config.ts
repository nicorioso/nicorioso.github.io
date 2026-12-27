import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

export const collections = {
  /** El id es `<idioma>/<slug>`; los datos del proyecto están en `src/data/site.ts`. */
  projects: defineCollection({
    loader: glob({ pattern: '{en,es}/*.md', base: './src/content/projects' }),
    schema: z.object({ description: z.string().max(180) }),
  }),
};
