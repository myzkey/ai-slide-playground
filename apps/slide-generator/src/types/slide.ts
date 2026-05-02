import { z } from "zod";

export const LayoutSchema = z.enum([
  "title",
  "section",
  "content",
  "bullets",
  "two-column",
  "quote"
]);

export const SlideSchema = z.object({
  title: z.string(),
  subtitle: z.string().optional(),
  body: z.string().optional(),
  bullets: z.array(z.string()).optional(),
  notes: z.string().optional(),
  layout: LayoutSchema,
  rightBody: z.string().optional(),
  quoteAuthor: z.string().optional()
});

export const SlideDeckSchema = z.object({
  title: z.string(),
  description: z.string().optional(),
  theme: z.string().default("white"),
  slides: z.array(SlideSchema).min(1)
});

export type Layout = z.infer<typeof LayoutSchema>;
export type Slide = z.infer<typeof SlideSchema>;
export type SlideDeck = z.infer<typeof SlideDeckSchema>;
