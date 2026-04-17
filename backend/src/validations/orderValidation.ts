import { z } from "zod";

export const createOrderSchema = z.object({
  body: z.object({
    shippingAddress: z.object({
      line1: z.string().min(5),
      city: z.string(),
      state: z.string(),
      postalCode: z.string(),
      country: z.string().default("India"),
    }),
    paymentMethod: z.enum([
      "CREDIT_CARD",
      "DEBIT_CARD",
      "UPI",
      "NET_BANKING",
      "COD",
    ]),
  }),
});

export const updateOrderStatusSchema = z.object({
  body: z.object({
    status: z.enum([
      "PENDING_PAYMENT",
      "CONFIRMED",
      "PROCESSING",
      "READY_FOR_PICKUP",
      "SHIPPED",
      "DELIVERED",
      "CANCELLED",
      "RETURNED",
    ]),
  }),
});
