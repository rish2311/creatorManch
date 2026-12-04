import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const userRoleEnum = pgEnum("user_role", ["creator", "brand"]);
export const campaignStatusEnum = pgEnum("campaign_status", [
  "draft",
  "active",
  "completed",
  "cancelled",
]);
export const dealStageEnum = pgEnum("deal_stage", [
  "escrow_funded",
  "product_shipped",
  "draft_submitted",
  "revisions_requested",
  "approved_live",
  "paid_out",
]);

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  avatarUrl: text("avatar_url"),
  activeRole: userRoleEnum("active_role").default("creator").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const creatorProfiles = pgTable("creator_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull()
    .unique(),
  username: text("username").notNull().unique(),
  headline: text("headline").notNull(),
  bio: text("bio"),
  city: text("city").notNull(),
  languages: text("languages").array().notNull(),
  niches: text("niches").array().notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  instagramFollowers: integer("instagram_followers").default(0).notNull(),
  youtubeSubscribers: integer("youtube_subscribers").default(0).notNull(),
  avgEngagementRate: numeric("avg_engagement_rate", {
    precision: 4,
    scale: 2,
  }).default("0.00"),
  topAudienceCity: text("top_audience_city"),
  topAudienceCityPct: integer("top_audience_city_pct").default(0),
  femaleAudiencePct: integer("female_audience_pct").default(50),
  authenticityScore: integer("authenticity_score").default(90),
  featuredReels: jsonb("featured_reels")
    .$type<
      { title: string; url: string; views: string; thumbnailUrl: string }[]
    >()
    .default([]),
  completedCollabsCount: integer("completed_collabs_count").default(0).notNull(),
  onTimeDeliveryPct: integer("on_time_delivery_pct").default(100).notNull(),
  rating: numeric("rating", { precision: 3, scale: 2 }).default("5.00"),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const creatorPackages = pgTable("creator_packages", {
  id: uuid("id").defaultRandom().primaryKey(),
  creatorId: uuid("creator_id")
    .references(() => creatorProfiles.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  priceInr: integer("price_inr").notNull(),
  deliveryDays: integer("delivery_days").default(4).notNull(),
  includesWhitelisting: boolean("includes_whitelisting").default(false).notNull(),
  whitelistingDays: integer("whitelisting_days").default(0),
  isActive: boolean("is_active").default(true).notNull(),
});

export const brandProfiles = pgTable("brand_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull()
    .unique(),
  brandName: text("brand_name").notNull(),
  handle: text("handle").notNull().unique(),
  websiteUrl: text("website_url"),
  category: text("category").notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
});

export const campaigns = pgTable("campaigns", {
  id: uuid("id").defaultRandom().primaryKey(),
  brandId: uuid("brand_id")
    .references(() => brandProfiles.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  niche: text("niche").notNull(),
  targetCity: text("target_city").notNull(),
  totalBudgetInr: integer("total_budget_inr").notNull(),
  creatorsNeeded: integer("creators_needed").notNull(),
  deliverableSummary: text("deliverable_summary").notNull(),
  briefDos: text("brief_dos").array().default([]),
  briefDonts: text("brief_donts").array().default([]),
  requiresProductShipping: boolean("requires_product_shipping")
    .default(false)
    .notNull(),
  status: campaignStatusEnum("status").default("active").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const deals = pgTable("deals", {
  id: uuid("id").defaultRandom().primaryKey(),
  campaignId: uuid("campaign_id")
    .references(() => campaigns.id, { onDelete: "cascade" })
    .notNull(),
  creatorId: uuid("creator_id")
    .references(() => creatorProfiles.id, { onDelete: "cascade" })
    .notNull(),
  brandId: uuid("brand_id")
    .references(() => brandProfiles.id, { onDelete: "cascade" })
    .notNull(),
  agreedAmountInr: integer("agreed_amount_inr").notNull(),
  stage: dealStageEnum("stage").default("escrow_funded").notNull(),
  escrowFunded: boolean("escrow_funded").default(false).notNull(),
  advanceReleasedInr: integer("advance_released_inr").default(0).notNull(),
  draftVideoUrl: text("draft_video_url"),
  draftVersion: integer("draft_version").default(1).notNull(),
  revisionNotes: text("revision_notes"),
  livePostUrl: text("live_post_url"),
  asciCompliant: boolean("asci_compliant").default(false).notNull(),
  deadline: timestamp("deadline").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const brandReviews = pgTable("brand_reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  dealId: uuid("deal_id")
    .references(() => deals.id, { onDelete: "cascade" })
    .notNull()
    .unique(),
  creatorId: uuid("creator_id")
    .references(() => creatorProfiles.id, { onDelete: "cascade" })
    .notNull(),
  brandId: uuid("brand_id")
    .references(() => brandProfiles.id, { onDelete: "cascade" })
    .notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull(),
  tags: text("tags").array().default([]),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
