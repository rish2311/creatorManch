import { z } from "zod";

import { isReservedUsername } from "@/lib/reserved-usernames";

export const roleSchema = z.object({
  role: z.enum(["creator", "brand"]),
});

export const creatorBasicsSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(30)
    .regex(/^[a-z0-9_]+$/, "Use lowercase letters, numbers, and underscores")
    .refine((value) => !isReservedUsername(value), "Username is reserved"),
  fullName: z.string().trim().min(2).max(120),
});

export const brandBasicsSchema = z.object({
  brandName: z.string().trim().min(2).max(120),
  handle: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(30)
    .regex(/^[a-z0-9_]+$/),
  websiteUrl: z.string().url().optional().or(z.literal("")),
  category: z.string().trim().max(80).optional(),
});
