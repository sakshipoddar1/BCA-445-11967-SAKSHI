import { z } from "zod";

export const createCategorySchema = z.object({
  body: z.object({
    name: z.string().min(2, "Category name is required"),
    slug: z.string().optional(), // Auto-generated if empty
    imageUrl: z.string().url().optional(),
  }),
});

export const createCollectionSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Collection name is required"),
    slug: z.string().optional(),
    description: z.string().optional(),
  }),
});
