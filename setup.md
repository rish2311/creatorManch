# CreatorManch — Phase 1 Technical Setup & Implementation Blueprint

This blueprint gets your local environment, repository, Supabase database, Drizzle ORM schema, authentication, and **shadcn/ui + Tailwind CSS** design system completely configured so you can immediately build the four UI screens without touching infrastructure later.

---

## 1. Prerequisites & Accounts to Create (15 Minutes)

Ensure your machine has **Node.js `20.9+**` (`node -v`) and **Git** installed, and create free accounts on:

1. **GitHub** (for your private `creatormanch` repository)
2. **Supabase** (`supabase.com` — create a new project named `creatormanch-prod` in the **Mumbai `ap-south-1**` region for lowest latency in India)
3. **Vercel** (`vercel.com` — link to your GitHub account)

---

## 2. Project Scaffolding & Core Dependencies

Run the following commands in your terminal to initialize Next.js (App Router, TypeScript, Tailwind CSS, ESLint, `src/` directory) and install all required Phase 1 packages:

```bash
# 1. Create the Next.js project
npx create-next-app@latest creatormanch --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"

cd creatormanch

# 2. Initialize shadcn/ui (select New York style, Zinc/Neutral base color, CSS variables = yes)
npx shadcn@latest init

# 3. Install core shadcn/ui components needed for our 4 screens
npx shadcn@latest add button card badge input label textarea select dialog sheet tabs avatar progress separator switch checkbox dropdown-menu table

# 4. Install Supabase SSR + Client, Drizzle ORM, Icons, Charts & Validation
npm install @supabase/supabase-js @supabase/ssr drizzle-orm postgres lucide-react recharts zod react-hook-form @hookform/resolvers
npm install -D drizzle-kit dotenv tsx

```

*(Sources: Next.js CLI `create-next-app`, `shadcn/ui`, and Drizzle ORM Supabase setup guides.)*

---

## 3. Clean Folder Architecture (`src/`)

Organize your `src/` directory before building screens so public Media Kits, Brand workspaces, Creator dashboards, and Deal Rooms stay cleanly separated:

```text
src/
├── app/
│   ├── (marketing)/              # Public landing page & waitlist (creatormanch.in)
│   │   └── page.tsx
│   ├── (public-profile)/         # Shareable Creator Live Media Kits (creatormanch.in/ananya)
│   │   └── [username]/
│   │       └── page.tsx
│   ├── (auth)/                   # Login, Signup & Role Onboarding (Creator vs Brand)
│   │   ├── login/page.tsx
│   │   └── onboarding/page.tsx
│   ├── (workspace)/              # Authenticated App Shell (Sidebar + Topbar)
│   │   ├── layout.tsx
│   │   ├── creator/              # Creator Home, Opportunities Hub, Media Kit Editor, Earnings
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── opportunities/page.tsx
│   │   │   └── media-kit/page.tsx
│   │   ├── brand/                # Brand Campaigns, Brief Builder & AI Match Screen
│   │   │   ├── campaigns/page.tsx
│   │   │   └── campaigns/[id]/match/page.tsx
│   │   └── deal-room/[dealId]/   # Shared Brand + Creator Collaboration & Escrow Tracker
│   │       └── page.tsx
│   └── api/
│       ├── auth/callback/route.ts
│       └── webhooks/razorpay/route.ts
├── components/
│   ├── ui/                       # Auto-generated shadcn/ui primitives
│   ├── shared/                   # Navbar, Sidebar, VerifiedBadge, ProofPill
│   ├── media-kit/                # RateCardShelf, AudienceDonut, FeaturedReels
│   ├── campaign-match/           # BudgetSplitBar, MatchedCreatorRow, ShortlistDrawer
│   └── deal-room/                # MilestoneStepper, DraftPlayer, PaymentTimeline
├── db/
│   ├── index.ts                  # Drizzle + Postgres connection pool
│   └── schema.ts                 # Complete PostgreSQL schema
└── lib/
    ├── supabase/
    │   ├── client.ts             # Browser Supabase client
    │   ├── server.ts             # Server Component / Server Action Supabase client
    │   └── middleware.ts         # Session refresh helper
    └── utils.ts

```

---

## 4. Environment Variables (`.env.local`)

In your **Supabase Dashboard → Project Settings → API & Database**, copy your credentials into `.env.local` at the project root:

```env
# Supabase Public Keys
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-public-key

# Supabase Server & Drizzle Database Connection (Use Transaction Pooler URI on port 6543)
SUPABASE_SERVICE_ROLE_KEY=your-service-role-secret-key
DATABASE_URL=postgresql://postgres.[your-project-ref]:[YOUR-PASSWORD]@aws-0-ap-south-1.pooler.supabase.com:6543/postgres

# App URL
NEXT_PUBLIC_APP_URL=http://localhost:3000

```

---

## 5. Database Schema (`src/db/schema.ts`) & Drizzle Config

Create `src/db/schema.ts` to model all four screens (Creator profiles, fixed rate packages, brand campaigns, shortlists, and Deal Room escrow milestones):

```typescript
import {
  pgTable,
  uuid,
  text,
  integer,
  boolean,
  timestamp,
  numeric,
  jsonb,
  pgEnum,
} from 'drizzle-orm/pg-core';

export const userRoleEnum = pgEnum('user_role', ['creator', 'brand']);
export const campaignStatusEnum = pgEnum('campaign_status', ['draft', 'active', 'completed', 'cancelled']);
export const dealStageEnum = pgEnum('deal_stage', [
  'escrow_funded',
  'product_shipped',
  'draft_submitted',
  'revisions_requested',
  'approved_live',
  'paid_out',
]);

// 1. Core Users Table (Linked to Supabase Auth UUID)
export const users = pgTable('users', {
  id: uuid('id').primaryKey(),
  email: text('email').notNull().unique(),
  fullName: text('full_name').notNull(),
  avatarUrl: text('avatar_url'),
  activeRole: userRoleEnum('active_role').default('creator').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 2. Creator Public Profile & Live Media Kit
export const creatorProfiles = pgTable('creator_profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  username: text('username').notNull().unique(), // e.g. "ananya" -> creatormanch.in/ananya
  headline: text('headline').notNull(),
  bio: text('bio'),
  city: text('city').notNull(),
  languages: text('languages').array().notNull(), // ['Hindi', 'English', 'Kannada']
  niches: text('niches').array().notNull(), // ['Fashion', 'Lifestyle']
  isVerified: boolean('is_verified').default(false).notNull(),
  instagramFollowers: integer('instagram_followers').default(0).notNull(),
  youtubeSubscribers: integer('youtube_subscribers').default(0).notNull(),
  avgEngagementRate: numeric('avg_engagement_rate', { precision: 4, scale: 2 }).default('0.00'),
  topAudienceCity: text('top_audience_city'),
  topAudienceCityPct: integer('top_audience_city_pct').default(0),
  femaleAudiencePct: integer('female_audience_pct').default(50),
  authenticityScore: integer('authenticity_score').default(90),
  featuredReels: jsonb('featured_reels').$type<{ title: string; url: string; views: string; thumbnailUrl: string }[]>().default([]),
  completedCollabsCount: integer('completed_collabs_count').default(0).notNull(),
  onTimeDeliveryPct: integer('on_time_delivery_pct').default(100).notNull(),
  rating: numeric('rating', { precision: 3, scale: 2 }).default('5.00'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// 3. Creator Buyable Rate Card Packages
export const creatorPackages = pgTable('creator_packages', {
  id: uuid('id').defaultRandom().primaryKey(),
  creatorId: uuid('creator_id').references(() => creatorProfiles.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(), // e.g., "1 Instagram Reel + Story"
  description: text('description').notNull(),
  priceInr: integer('price_inr').notNull(), // Stored in INR (e.g., 4800)
  deliveryDays: integer('delivery_days').default(4).notNull(),
  includesWhitelisting: boolean('includes_whitelisting').default(false).notNull(),
  whitelistingDays: integer('whitelisting_days').default(0),
  isActive: boolean('is_active').default(true).notNull(),
});

// 4. Brand Profiles
export const brandProfiles = pgTable('brand_profiles', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull().unique(),
  brandName: text('brand_name').notNull(),
  handle: text('handle').notNull().unique(),
  websiteUrl: text('website_url'),
  category: text('category').notNull(), // e.g., "D2C Fashion"
  isVerified: boolean('is_verified').default(false).notNull(),
});

// 5. Brand Campaigns (Drives the Campaign Match Screen)
export const campaigns = pgTable('campaigns', {
  id: uuid('id').defaultRandom().primaryKey(),
  brandId: uuid('brand_id').references(() => brandProfiles.id, { onDelete: 'cascade' }).notNull(),
  title: text('title').notNull(), // e.g., "Bengaluru Fashion Launch"
  niche: text('niche').notNull(),
  targetCity: text('target_city').notNull(),
  totalBudgetInr: integer('total_budget_inr').notNull(),
  creatorsNeeded: integer('creators_needed').notNull(),
  deliverableSummary: text('deliverable_summary').notNull(), // e.g., "5 Reels"
  briefDos: text('brief_dos').array().default([]),
  briefDonts: text('brief_donts').array().default([]),
  requiresProductShipping: boolean('requires_product_shipping').default(false).notNull(),
  status: campaignStatusEnum('status').default('active').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 6. Deal Rooms (Active Collaborations & Escrow Milestones)
export const deals = pgTable('deals', {
  id: uuid('id').defaultRandom().primaryKey(),
  campaignId: uuid('campaign_id').references(() => campaigns.id, { onDelete: 'cascade' }).notNull(),
  creatorId: uuid('creator_id').references(() => creatorProfiles.id, { onDelete: 'cascade' }).notNull(),
  brandId: uuid('brand_id').references(() => brandProfiles.id, { onDelete: 'cascade' }).notNull(),
  agreedAmountInr: integer('agreed_amount_inr').notNull(),
  stage: dealStageEnum('stage').default('escrow_funded').notNull(),
  escrowFunded: boolean('escrow_funded').default(false).notNull(),
  advanceReleasedInr: integer('advance_released_inr').default(0).notNull(),
  draftVideoUrl: text('draft_video_url'),
  draftVersion: integer('draft_version').default(1).notNull(),
  revisionNotes: text('revision_notes'),
  livePostUrl: text('live_post_url'),
  asciCompliant: boolean('asci_compliant').default(false).notNull(),
  deadline: timestamp('deadline').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// 7. Verified Brand Reviews (LinkedIn-style Endorsements)
export const brandReviews = pgTable('brand_reviews', {
  id: uuid('id').defaultRandom().primaryKey(),
  dealId: uuid('deal_id').references(() => deals.id, { onDelete: 'cascade' }).notNull().unique(),
  creatorId: uuid('creator_id').references(() => creatorProfiles.id, { onDelete: 'cascade' }).notNull(),
  brandId: uuid('brand_id').references(() => brandProfiles.id, { onDelete: 'cascade' }).notNull(),
  rating: integer('rating').notNull(), // 1 to 5
  comment: text('comment').notNull(),
  tags: text('tags').array().default([]), // ['On-time Delivery', 'High ROAS']
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

```

Create `src/db/index.ts` (disabling `prepare` for Supabase Transaction Pooler compatibility) and `drizzle.config.ts` in your project root:

```typescript
// src/db/index.ts
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL!;
const client = postgres(connectionString, { prepare: false });
export const db = drizzle(client, { schema });

```

```typescript
// drizzle.config.ts
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schema.ts',
  dialect: 'postgresql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});

```

Push your schema directly to Supabase PostgreSQL:

```bash
npx drizzle-kit push

```

*(Source: Drizzle ORM Supabase Transaction Pooler & `drizzle-kit push` documentation.)*

---

## 6. Design System Tokens (`src/app/globals.css` & Fonts)

Configure your typography (**Plus Jakarta Sans** for headings/UI + **JetBrains Mono** for `₹` rates and verified engagement numbers) and your **CreatorManch** brand color tokens in `src/app/layout.tsx` and `src/app/globals.css` so every component matches your finalized UI mockups:

```typescript
// src/app/layout.tsx
import type { Metadata } from 'next';
import { Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['500', '600', '700'],
});

export const metadata: Metadata = {
  title: 'CreatorManch — India’s Verified Creator & Brand Marketplace',
  description: 'Discover vetted Indian creators, launch campaigns with live budget allocation, and collaborate securely with milestone escrow.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#FAF9F6] font-sans text-[#111827] antialiased">
        {children}
      </body>
    </html>
  );
}

```

Add these utility color variables to `src/app/globals.css`:

```css
:root {
  --cm-canvas: #FAF9F6;       /* Warm off-white workspace background */
  --cm-indigo: #1B1E36;       /* B2B trust & primary dark brand ink */
  --cm-royal: #3B389C;        /* Active workspace tabs & primary CTAs */
  --cm-marigold: #F26A36;     /* Creator spotlight & escrow action accent */
  --cm-emerald: #10B981;      /* Verified metrics & escrow-funded badges */
}

```

---

## 7. Phase 1 Completion Verification Checklist

Run `npm run dev` and confirm these 4 checks pass before starting UI development:

* [ ] `http://localhost:3000` loads cleanly with **Plus Jakarta Sans** on the `#FAF9F6` canvas and zero console errors.
* [ ] `npx drizzle-kit push` exits with `[✓] Changes applied` and all 7 tables appear inside your **Supabase Table Editor**.
* [ ] Your **CreatorManch** SVG logo and favicon are placed in `public/logo.svg` and `src/app/icon.svg`.
* [ ] Initial commit pushed to GitHub (`git add . && git commit -m "chore: phase 1 setup"`).

Once these checks pass, you are 100% ready to start building UI screens—starting with **Screen 1: The Public Creator Live Media Kit (`src/app/(public-profile)/[username]/page.tsx`)** so you have a shareable URL ready for your first creator onboardings.