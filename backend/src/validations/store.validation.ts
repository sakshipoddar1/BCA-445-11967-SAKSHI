import { z } from "zod";

export const createStoreSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Store name is required"),
    // The Store schema only has a 'location' string, not individual address components
    location: z.string().min(3, "Location is required").optional(),
  }),
});

export const updateStoreSchema = z.object({
  body: z.object({
    name: z.string().optional(),
    location: z.string().optional(),
  }),
});
