import { z } from 'zod';

const headingBlockSchema = z.object({
  type: z.literal('heading'),
  title: z.string().min(1),
  subtitle: z.string().optional()
});

const bulletsBlockSchema = z.object({
  type: z.literal('bullets'),
  title: z.string().min(1),
  items: z.array(z.string().min(1)).min(1)
});

const calloutBlockSchema = z.object({
  type: z.literal('callout'),
  variant: z.enum(['insight', 'recommendation']),
  text: z.string().min(1)
});

const tableBlockSchema = z.object({
  type: z.literal('table'),
  title: z.string().min(1),
  headers: z.array(z.string().min(1)).min(1),
  rows: z.array(z.array(z.string())).min(1)
});

export const blockSchema = z.discriminatedUnion('type', [
  headingBlockSchema,
  bulletsBlockSchema,
  calloutBlockSchema,
  tableBlockSchema
]);

export const sectionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  blocks: z.array(blockSchema).min(1)
});

export const deckSchema = z.object({
  title: z.string().min(1),
  client: z.string().min(1),
  date: z.string().datetime({ offset: true }),
  sections: z.array(sectionSchema).min(1)
});

export type Deck = z.infer<typeof deckSchema>;

export const parseDeck = (input: unknown) => deckSchema.safeParse(input);
