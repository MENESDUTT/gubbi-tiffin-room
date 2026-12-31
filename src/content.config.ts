/**
 * Describes what the files in src/data must look like.
 * If the menu has a missing price or a misspelt tag, the build fails here
 * with a clear message instead of publishing a broken page.
 */
import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const time = z
  .string()
  .regex(/^([01]\d|2[0-3]):[0-5]\d$/, 'Use 24-hour time, like 06:30');

const menu = defineCollection({
  loader: file('src/data/menu.yaml'),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      title: z.string(),
      kannada: z.string(),
      /** Leave out for dishes served all day. */
      served: z.object({ from: time, until: time }).optional(),
      items: z.array(
        z
          .object({
            name: z.string(),
            kannada: z.string(),
            description: z.string(),
            price: z.number().int().positive(),
            contains: z.array(z.enum(['dairy', 'wheat', 'nuts'])).default([]),
            popular: z.boolean().default(false),
            image: image().optional(),
          })
          .strict()
          .refine((dish) => !dish.popular || dish.image, 'A popular dish needs an image'),
      ),
    }),
});

const questions = defineCollection({
  loader: file('src/data/questions.yaml'),
  schema: z.object({ question: z.string(), answer: z.string() }),
});

export const collections = { menu, questions };
