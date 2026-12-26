/* Content collections — the files the CMS edits (see docs/CMS.md). */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const products = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/products' }),
  schema: z.object({
    name: z.string(),
    category: z.enum(['rings', 'earrings']),
    handle: z.string(),               // URL name, e.g. do-ner → /rings/do-ner/
    price: z.number(),
    sku: z.string(),
    order: z.number().default(99),
    featured: z.boolean().default(false),
    published: z.boolean().default(true),
    render: z.string().optional(),            // product render on light grey
    images: z.array(z.string()).default([]),  // on-model photos; the first shows on hover
    editorial: z.array(z.string()).default([])
  })
});

const stockists = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/stockists' }),
  schema: z.object({
    name: z.string(),
    neighbourhood: z.string().default(''),
    address: z.string(),
    hours_en: z.string().default(''),
    hours_de: z.string().default(''),
    photo: z.string().optional(),
    website: z.string().optional(),
    instagram: z.string().optional(),
    mapsUrl: z.string().optional(),
    order: z.number().default(99),
    published: z.boolean().default(true)
  })
});

const events = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['market', 'popup']).default('market'),
    startDate: z.coerce.date(),
    endDate: z.coerce.date().optional(),
    venue: z.string().default(''),
    address: z.string().default(''),
    hours_en: z.string().default(''),
    hours_de: z.string().default(''),
    link: z.string().optional(),
    published: z.boolean().default(true)
  })
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string().optional()
  })
});

export const collections = { products, stockists, events, legal };
