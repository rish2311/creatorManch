import {
  boolean,
  integer,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  text,
  timestamp,
  unique,
  uuid,
} from "drizzle-orm/pg-core";

export {
  account,
  accountRelations,
  session,
  sessionRelations,
  user,
  userRelations,
  verification,
} from "./auth-schema";

export const userRoleEnum = pgEnum("user_role", ["creator", "brand"]);
export const onboardingStepEnum = pgEnum("onboarding_step", [
  "auth_complete",
  "role_pending",
  "profile_pending",
  "complete",
]);
export const accountStatusEnum = pgEnum("account_status", [
  "active",
  "suspended",
  "pending_deletion",
]);
export const socialPlatformEnum = pgEnum("social_platform", [
  "instagram",
  "youtube",
]);
export const usageRightsEnum = pgEnum("usage_rights", [
  "organic_only",
  "paid_30d",
  "paid_90d",
  "paid_180d",
  "perpetual_whitelisting",
]);
export const reportStatusEnum = pgEnum("report_status", [
  "open",
  "reviewing",
  "resolved",
  "dismissed",
]);
export const dataRequestTypeEnum = pgEnum("data_request_type", [
  "export",
  "deletion",
]);
export const dataRequestStatusEnum = pgEnum("data_request_status", [
  "requested",
  "in_progress",
  "completed",
  "rejected",
]);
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

export type PackageDeliverable = {
  platform: "instagram" | "youtube";
  format: "reel" | "story" | "post" | "short" | "video";
  quantity: number;
};

export const users = pgTable("users", {
  id: uuid("id").primaryKey(),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  avatarStorageBucket: text("avatar_storage_bucket"),
  avatarStorageKey: text("avatar_storage_key"),
  activeRole: userRoleEnum("active_role"),
  onboardingStep: onboardingStepEnum("onboarding_step")
    .default("role_pending")
    .notNull(),
  accountStatus: accountStatusEnum("account_status").default("active").notNull(),
  termsVersion: text("terms_version"),
  termsAcceptedAt: timestamp("terms_accepted_at"),
  privacyVersion: text("privacy_version"),
  privacyAcceptedAt: timestamp("privacy_accepted_at"),
  marketingConsentAt: timestamp("marketing_consent_at"),
  isAdultConfirmed: boolean("is_adult_confirmed").default(false).notNull(),
  adultConfirmedAt: timestamp("adult_confirmed_at"),
  isAdmin: boolean("is_admin").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const creatorProfiles = pgTable("creator_profiles", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull()
    .unique(),
  username: text("username").notNull().unique(),
  headline: text("headline"),
  bio: text("bio"),
  city: text("city"),
  languages: text("languages").array().default([]).notNull(),
  niches: text("niches").array().default([]).notNull(),
  isVerified: boolean("is_verified").default(false).notNull(),
  isPublished: boolean("is_published").default(false).notNull(),
  publishedAt: timestamp("published_at"),
  avgEngagementRate: numeric("avg_engagement_rate", {
    precision: 5,
    scale: 2,
  }),
  topAudienceCity: text("top_audience_city"),
  topAudienceCityPct: integer("top_audience_city_pct"),
  femaleAudiencePct: integer("female_audience_pct"),
  authenticityScore: integer("authenticity_score"),
  completedCollabsCount: integer("completed_collabs_count"),
  onTimeDeliveryPct: integer("on_time_delivery_pct"),
  rating: numeric("rating", { precision: 3, scale: 2 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const creatorSocialAccounts = pgTable(
  "creator_social_accounts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    creatorId: uuid("creator_id")
      .references(() => creatorProfiles.id, { onDelete: "cascade" })
      .notNull(),
    platform: socialPlatformEnum("platform").notNull(),
    handle: text("handle"),
    profileUrl: text("profile_url").notNull(),
    followerCount: integer("follower_count"),
    createdAt: timestamp("created_at").defaultNow().notNull(),
    updatedAt: timestamp("updated_at").defaultNow().notNull(),
  },
  (table) => [unique().on(table.creatorId, table.platform)],
);

export const creatorPortfolio = pgTable("creator_portfolio", {
  id: uuid("id").defaultRandom().primaryKey(),
  creatorId: uuid("creator_id")
    .references(() => creatorProfiles.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  externalUrl: text("external_url").notNull(),
  thumbnailBucket: text("thumbnail_bucket"),
  thumbnailKey: text("thumbnail_key"),
  viewCount: integer("view_count"),
  sortOrder: integer("sort_order").default(0).notNull(),
  isFeatured: boolean("is_featured").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const creatorPackages = pgTable("creator_packages", {
  id: uuid("id").defaultRandom().primaryKey(),
  creatorId: uuid("creator_id")
    .references(() => creatorProfiles.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  description: text("description").notNull(),
  pricePaise: integer("price_paise").notNull(),
  deliveryDays: integer("delivery_days").notNull(),
  revisionsIncluded: integer("revisions_included").default(1).notNull(),
  usageRights: usageRightsEnum("usage_rights").notNull(),
  deliverables: jsonb("deliverables")
    .$type<PackageDeliverable[]>()
    .notNull(),
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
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
  category: text("category"),
  isVerified: boolean("is_verified").default(false).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const userReports = pgTable("user_reports", {
  id: uuid("id").defaultRandom().primaryKey(),
  reporterUserId: uuid("reporter_user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  targetUserId: uuid("target_user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  reason: text("reason").notNull(),
  details: text("details"),
  status: reportStatusEnum("status").default("open").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const accountDataRequests = pgTable("account_data_requests", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id")
    .references(() => users.id, { onDelete: "cascade" })
    .notNull(),
  type: dataRequestTypeEnum("type").notNull(),
  status: dataRequestStatusEnum("status").default("requested").notNull(),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

/** Sprint 2+ scaffold tables — kept for existing UI; not wired in Sprint 1. */
export const campaigns = pgTable("campaigns", {
  id: uuid("id").defaultRandom().primaryKey(),
  brandId: uuid("brand_id")
    .references(() => brandProfiles.id, { onDelete: "cascade" })
    .notNull(),
  title: text("title").notNull(),
  niche: text("niche").notNull(),
  targetCity: text("target_city").notNull(),
  totalBudgetPaise: integer("total_budget_paise").notNull(),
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
  agreedAmountPaise: integer("agreed_amount_paise").notNull(),
  stage: dealStageEnum("stage").default("escrow_funded").notNull(),
  escrowFunded: boolean("escrow_funded").default(false).notNull(),
  advanceReleasedPaise: integer("advance_released_paise").default(0).notNull(),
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
