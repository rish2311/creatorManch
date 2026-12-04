CREATE TYPE "public"."user_role" AS ENUM('creator', 'brand');
CREATE TYPE "public"."onboarding_step" AS ENUM('auth_complete', 'role_pending', 'profile_pending', 'complete');
CREATE TYPE "public"."account_status" AS ENUM('active', 'suspended', 'pending_deletion');
CREATE TYPE "public"."social_platform" AS ENUM('instagram', 'youtube');
CREATE TYPE "public"."usage_rights" AS ENUM('organic_only', 'paid_30d', 'paid_90d', 'paid_180d', 'perpetual_whitelisting');
CREATE TYPE "public"."report_status" AS ENUM('open', 'reviewing', 'resolved', 'dismissed');
CREATE TYPE "public"."data_request_type" AS ENUM('export', 'deletion');
CREATE TYPE "public"."data_request_status" AS ENUM('requested', 'in_progress', 'completed', 'rejected');
CREATE TYPE "public"."campaign_status" AS ENUM('draft', 'active', 'completed', 'cancelled');
CREATE TYPE "public"."deal_stage" AS ENUM('escrow_funded', 'product_shipped', 'draft_submitted', 'revisions_requested', 'approved_live', 'paid_out');

CREATE TABLE "users" (
  "id" uuid PRIMARY KEY NOT NULL,
  "email" text NOT NULL UNIQUE,
  "full_name" text NOT NULL,
  "avatar_storage_bucket" text,
  "avatar_storage_key" text,
  "active_role" "user_role",
  "onboarding_step" "onboarding_step" DEFAULT 'role_pending' NOT NULL,
  "account_status" "account_status" DEFAULT 'active' NOT NULL,
  "terms_version" text,
  "terms_accepted_at" timestamp,
  "privacy_version" text,
  "privacy_accepted_at" timestamp,
  "marketing_consent_at" timestamp,
  "is_adult_confirmed" boolean DEFAULT false NOT NULL,
  "adult_confirmed_at" timestamp,
  "is_admin" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "creator_profiles" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE cascade,
  "username" text NOT NULL UNIQUE,
  "headline" text,
  "bio" text,
  "city" text,
  "languages" text[] DEFAULT '{}' NOT NULL,
  "niches" text[] DEFAULT '{}' NOT NULL,
  "is_verified" boolean DEFAULT false NOT NULL,
  "is_published" boolean DEFAULT false NOT NULL,
  "published_at" timestamp,
  "avg_engagement_rate" numeric(5, 2),
  "top_audience_city" text,
  "top_audience_city_pct" integer,
  "female_audience_pct" integer,
  "authenticity_score" integer,
  "completed_collabs_count" integer,
  "on_time_delivery_pct" integer,
  "rating" numeric(3, 2),
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "creator_social_accounts" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "creator_id" uuid NOT NULL REFERENCES "creator_profiles"("id") ON DELETE cascade,
  "platform" "social_platform" NOT NULL,
  "handle" text,
  "profile_url" text NOT NULL,
  "follower_count" integer,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL,
  CONSTRAINT "creator_social_accounts_creator_id_platform_unique" UNIQUE("creator_id","platform")
);

CREATE TABLE "creator_portfolio" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "creator_id" uuid NOT NULL REFERENCES "creator_profiles"("id") ON DELETE cascade,
  "title" text NOT NULL,
  "external_url" text NOT NULL,
  "thumbnail_bucket" text,
  "thumbnail_key" text,
  "view_count" integer,
  "sort_order" integer DEFAULT 0 NOT NULL,
  "is_featured" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "creator_packages" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "creator_id" uuid NOT NULL REFERENCES "creator_profiles"("id") ON DELETE cascade,
  "title" text NOT NULL,
  "description" text NOT NULL,
  "price_paise" integer NOT NULL,
  "delivery_days" integer NOT NULL,
  "revisions_included" integer DEFAULT 1 NOT NULL,
  "usage_rights" "usage_rights" NOT NULL,
  "deliverables" jsonb NOT NULL,
  "is_active" boolean DEFAULT true NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "brand_profiles" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL UNIQUE REFERENCES "users"("id") ON DELETE cascade,
  "brand_name" text NOT NULL,
  "handle" text NOT NULL UNIQUE,
  "website_url" text,
  "category" text,
  "is_verified" boolean DEFAULT false NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "user_reports" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "reporter_user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE cascade,
  "target_user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE cascade,
  "reason" text NOT NULL,
  "details" text,
  "status" "report_status" DEFAULT 'open' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "account_data_requests" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "user_id" uuid NOT NULL REFERENCES "users"("id") ON DELETE cascade,
  "type" "data_request_type" NOT NULL,
  "status" "data_request_status" DEFAULT 'requested' NOT NULL,
  "notes" text,
  "created_at" timestamp DEFAULT now() NOT NULL,
  "updated_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "campaigns" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "brand_id" uuid NOT NULL REFERENCES "brand_profiles"("id") ON DELETE cascade,
  "title" text NOT NULL,
  "niche" text NOT NULL,
  "target_city" text NOT NULL,
  "total_budget_paise" integer NOT NULL,
  "creators_needed" integer NOT NULL,
  "deliverable_summary" text NOT NULL,
  "brief_dos" text[] DEFAULT '{}',
  "brief_donts" text[] DEFAULT '{}',
  "requires_product_shipping" boolean DEFAULT false NOT NULL,
  "status" "campaign_status" DEFAULT 'active' NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "deals" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "campaign_id" uuid NOT NULL REFERENCES "campaigns"("id") ON DELETE cascade,
  "creator_id" uuid NOT NULL REFERENCES "creator_profiles"("id") ON DELETE cascade,
  "brand_id" uuid NOT NULL REFERENCES "brand_profiles"("id") ON DELETE cascade,
  "agreed_amount_paise" integer NOT NULL,
  "stage" "deal_stage" DEFAULT 'escrow_funded' NOT NULL,
  "escrow_funded" boolean DEFAULT false NOT NULL,
  "advance_released_paise" integer DEFAULT 0 NOT NULL,
  "draft_video_url" text,
  "draft_version" integer DEFAULT 1 NOT NULL,
  "revision_notes" text,
  "live_post_url" text,
  "asci_compliant" boolean DEFAULT false NOT NULL,
  "deadline" timestamp NOT NULL,
  "created_at" timestamp DEFAULT now() NOT NULL
);

CREATE TABLE "brand_reviews" (
  "id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
  "deal_id" uuid NOT NULL UNIQUE REFERENCES "deals"("id") ON DELETE cascade,
  "creator_id" uuid NOT NULL REFERENCES "creator_profiles"("id") ON DELETE cascade,
  "brand_id" uuid NOT NULL REFERENCES "brand_profiles"("id") ON DELETE cascade,
  "rating" integer NOT NULL,
  "comment" text NOT NULL,
  "tags" text[] DEFAULT '{}',
  "created_at" timestamp DEFAULT now() NOT NULL
);
