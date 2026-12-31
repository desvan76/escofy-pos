import { z } from "zod";

const name = z.string().trim().min(1, "Name is required").max(100);
const username = z
  .string()
  .trim()
  .toLowerCase()
  .min(3, "Username must be at least 3 characters")
  .max(30)
  .regex(/^[a-z0-9._-]+$/, "Username can only contain letters, numbers, dots, hyphens, and underscores");
const password = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .max(72, "Password must not exceed 72 characters");

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

export const createCashierSchema = z.object({ name, username, password });

export const updateCashierSchema = z
  .object({ name, username, password, isActive: z.boolean() })
  .partial()
  .refine((data) => Object.keys(data).length > 0, "No data to update");

export const idSchema = z.coerce.number().int().positive();