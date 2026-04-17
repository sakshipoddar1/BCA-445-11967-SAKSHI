import { z } from "zod";

export const registerUserSchema = z.object({
  body: z.object({
    fullName: z
      .string({ required_error: "Full name is required" })
      .min(2, "Name must be at least 2 characters long"),

    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email address"),

    password: z
      .string({ required_error: "Password is required" })
      .min(6, "Password must be at least 6 characters long"),

    phone: z
      .string({ required_error: "Phone number is required" })
      .min(10, "Phone number must be valid"),
  }),
});

export const loginUserSchema = z.object({
  body: z.object({
    email: z
      .string({ required_error: "Email is required" })
      .email("Invalid email address"),

    password: z
      .string({ required_error: "Password is required" })
      .min(1, "Password cannot be empty"),
  }),
});
