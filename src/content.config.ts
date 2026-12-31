import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    titleJa: z.string().optional(),
    description: z.string(),
    date: z.coerce.date(),
    servings: z.number(),
    prepMinutes: z.number(),
    cookMinutes: z.number(),
    category: z.string(),
    allergens: z.array(z.string()).default([]),
    ingredients: z.array(
      z.object({
        item: z.string(),
        amount: z.string(),
        note: z.string().optional(),
      })
    ),
    steps: z.array(z.string()),
    substitutes: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { recipes };

// 例：src/content.config.ts の schema 部分
schema: z.object({
  title: z.string(),
  titleJa: z.string().optional(),
  image: z.string().optional(), // ← ★この1行を追加する
  description: z.string(),
  // ...（他の項目はそのまま）
}),
