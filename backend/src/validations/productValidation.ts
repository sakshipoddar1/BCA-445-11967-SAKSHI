import { z } from "zod";

const variantSchema = z.object({
  name: z.string().min(1, "Variant name is required"), // e.g. "Size 6"
  sku: z.string().min(1, "SKU is required"),
  price: z.number().min(0),
  weightGrams: z.number().min(0),
});

export const createProductSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Name must be at least 3 chars"),
    slug: z.string().min(3).optional(),
    description: z.string().optional(),
    basePrice: z.number().min(0),
    categoryId: z.number().int(),

    // Changed to an array since it's a many-to-many relationship
    collectionIds: z.array(z.number().int()).optional(),

    // Filtering Fields
    material: z.string().optional(),
    gemstone: z.string().optional(),
    isBestSeller: z.boolean().optional(),
    isNewArrival: z.boolean().optional(),

    imageUrls: z.array(z.string()).optional(),

    // Initial Variants (Optional but recommended)
    variants: z.array(variantSchema).optional(),
  }),
});

export const updateProductSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    description: z.string().optional(),
    basePrice: z.number().optional(),
    categoryId: z.number().int().optional(),
    collectionIds: z.array(z.number().int()).optional(),
    material: z.string().optional(),
    gemstone: z.string().optional(),
    isBestSeller: z.boolean().optional(),
    isNewArrival: z.boolean().optional(),
    imageUrls: z.array(z.string()).optional(),
  }),
});
