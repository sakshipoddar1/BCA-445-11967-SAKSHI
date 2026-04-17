import { z } from "zod";

export const addToCartSchema = z.object({
  body: z.object({
    variantId: z.number().int({ message: "Variant ID is required" }),
    quantity: z.number().min(1).default(1),
  }),
});

export const updateCartItemSchema = z.object({
  body: z.object({
    quantity: z.number().min(1, "Quantity must be at least 1"),
  }),
});

export const toggleWishlistSchema = z.object({
  body: z.object({
    productId: z.number().int({ message: "Product ID is required" }),
  }),
});
