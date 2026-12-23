import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const pending = z.array(z.string()).default([]);

const programs = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/programs' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      summary: z.string(),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      pending,
    }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      lead: z.string().optional(),
      photo: image().optional(),
      photoAlt: z.string().optional(),
      pending,
    }),
});

const home = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/home' }),
  schema: z.object({
    description: z.string(),
    title: z.string(),
    lead: z.string(),
    heroAlt: z.string(),
    seePrograms: z.string(),
    programsTitle: z.string(),
    healthPhotoPending: z.string(),
    storyTitle: z.string(),
    story: z.array(z.string()),
    storyLink: z.string(),
    storyAlt: z.string(),
    giveTitle: z.string(),
    giveText: z.string(),
    giveButton: z.string(),
    giveLink: z.string(),
    placeTitle: z.string(),
    placeText: z.string(),
    placeLink: z.string(),
    placeAlt: z.string(),
  }),
});

const giving = defineCollection({
  loader: glob({ pattern: '*.yaml', base: './src/content/giving' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lead: z.string(),
    options: z.array(
      z.object({
        link: z.enum(['monthly', 'yearly', 'once']),
        title: z.string(),
        text: z.string(),
        button: z.string(),
      }),
    ),
    linkPending: z.string(),
    questions: z.array(z.object({ q: z.string(), a: z.string() })),
    questionsTitle: z.string(),
    pending,
  }),
});

export const collections = { programs, pages, home, giving };
