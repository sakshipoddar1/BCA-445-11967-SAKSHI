import { z } from "zod";

export const addInventorySchema = z.object({
  body: z.object({
    variantId: z.number().int({ message: "Variant ID is required" }),
    storeId: z.number().int().optional(), // Null = Central Warehouse
    quantity: z.number().int().min(1).default(1),
    barcodes: z.array(z.string()).optional(),
    // costPrice and supplier were removed because they aren't in your Item schema
  }),
});

export const transferInventorySchema = z.object({
  body: z.object({
    itemIds: z.array(z.number().int()),
    targetStoreId: z.number().int({ message: "Target Store ID is required" }),
  }),
});
