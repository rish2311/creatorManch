import { z } from "zod";

import { isReservedUsername } from "@/lib/reserved-usernames";

export const deliverableSchema = z.object({
  platform: z.enum(["instagram", "youtube"]),
  format: z.enum(["reel", "story", "post", "short", "video"]),
  quantity: z.number().int().min(1).max(20),
});

export const profileUpdateSchema = z.object({
  username: z
    .string()
    .trim()
    .toLowerCase()
    .min(3)
    .max(30)
    .regex(/^[a-z0-9_]+$/)
    .refine((value) => !isReservedUsername(value), "Username is reserved"),
  headline: z.string().trim().max(160).optional().or(z.literal("")),
  bio: z.string().trim().max(2000).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  languages: z.array(z.string().trim().min(1)).max(12).default([]),
  niches: z.array(z.string().trim().min(1)).max(12).default([]),
  avgEngagementRate: z.number().min(0).max(100).nullable().optional(),
  topAudienceCity: z.string().trim().max(80).nullable().optional(),
  topAudienceCityPct: z.number().int().min(0).max(100).nullable().optional(),
  femaleAudiencePct: z.number().int().min(0).max(100).nullable().optional(),
});

export const socialAccountSchema = z.object({
  platform: z.enum(["instagram", "youtube"]),
  profileUrl: z.string().url(),
  handle: z.string().trim().max(80).optional().or(z.literal("")),
  followerCount: z.number().int().min(0).nullable().optional(),
});

export const portfolioItemSchema = z.object({
  title: z.string().trim().min(1).max(120),
  externalUrl: z.string().url(),
  viewCount: z.number().int().min(0).nullable().optional(),
  sortOrder: z.number().int().min(0).default(0),
  isFeatured: z.boolean().default(false),
});

export const packageSchema = z.object({
  title: z.string().trim().min(1).max(120),
  description: z.string().trim().min(1).max(2000),
  priceInr: z.number().positive(),
  deliveryDays: z.number().int().min(1).max(90),
  revisionsIncluded: z.number().int().min(0).max(10),
  usageRights: z.enum([
    "organic_only",
    "paid_30d",
    "paid_90d",
    "paid_180d",
    "perpetual_whitelisting",
  ]),
  deliverables: z.array(deliverableSchema).min(1),
  isActive: z.boolean().default(true),
});

export function emptyToNullNumber(value: FormDataEntryValue | null) {
  if (value == null || value === "") {
    return null;
  }
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}
