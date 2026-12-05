# CreatorManch

**India's Verified Creator & Brand Marketplace** — discover creators, collaborate with confidence, and manage transparent collaboration terms and milestones.

---

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router) + [React 19](https://react.dev/) + TypeScript
- **Styling & UI:** [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/), [Radix UI](https://www.radix-ui.com/), [Lucide Icons](https://lucide.dev/), [Recharts](https://recharts.org/)
- **Database & ORM:** PostgreSQL (Supabase) + [Drizzle ORM](https://orm.drizzle.team/) (`postgres` driver)
- **Auth & Storage:** [Better Auth](https://www.better-auth.com/) (email/password + Google OAuth, Drizzle adapter) & Supabase Private Storage (`@supabase/supabase-js` service role)
- **Forms & Validation:** [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)
- **Testing & Quality:** [Vitest](https://vitest.dev/), [Playwright](https://playwright.dev/), ESLint

---

## Features & Architecture

### Implemented (Sprint 1 Core)
- **Authentication & Onboarding:** Better Auth email/password and Google OAuth (`/login`, `/signup`, `/forgot-password`, `/reset-password`, `/api/auth/[...all]`) with versioned consent tracking (Terms, Privacy, 18+) and transactional role-locked onboarding (`/onboarding`) for **Creators** and **Brands**.
- **Data Access Layer (DAL) & Fail-Closed Workspace:** Centralized server-side authorization (`src/lib/dal/index.ts`) using Better Auth `auth.api.getSession()`, layout-level workspace guards (`src/app/(workspace)/layout.tsx`), and Postgres RLS lockdown (`drizzle/0001_rls_revoke_browser.sql`).
- **Creator Media Kit & Public Profile:** Creator media kit editor (`/media-kit`) with completeness scoring, paise-based integer package pricing (`price_paise`), and public creator profile pages (`/[username]`) with server-minted short-lived signed URLs for published assets.
- **Private Storage:** Object uploads (`avatars`, `portfolio-thumbnails`, `verification-evidence`) stored in private Supabase Storage buckets, keyed by `{userId}/` with MIME/size validation and old-asset cleanup.
- **Moderation & Account Settings:** User reporting (`/report`) and privacy/account controls (`/settings`), plus an admin suspension utility (`src/scripts/suspend-user.ts`).

### Feature-Gated Scaffolds (Sprint 2–4)
Routes for **Creator Dashboard** (`/dashboard`), **Opportunities** (`/opportunities`), **Brand Home & Campaigns** (`/home`, `/campaigns`), and **Deal Rooms** (`/deals`, `/deals/[dealId]`) are present in the codebase behind `NEXT_PUBLIC_SCAFFOLDS_ENABLED` (`src/lib/features.ts`). Keep `NEXT_PUBLIC_SCAFFOLDS_ENABLED=false` for production/pilot environments.

---

## Prerequisites

- **Node.js** 20+ and **npm**
- A **Supabase** project (Postgres + Storage; Auth is handled by Better Auth)
- Google OAuth credentials (optional locally) and a `BETTER_AUTH_SECRET`

---

## Getting Started

### 1. Install dependencies

```bash
cd creatormanch
npm install
```

### 2. Configure environment variables

Copy the example environment file and fill in credentials:

```bash
cp .env.local.example .env.local
```

Required variables in `.env.local`:

| Variable | Description |
| --- | --- |
| `BETTER_AUTH_SECRET` | Auth secret (`openssl rand -base64 32`) |
| `BETTER_AUTH_URL` | Auth base URL (e.g., `http://localhost:3000`) |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Google OAuth (redirect: `/api/auth/callback/google`) |
| `RESEND_API_KEY` / `EMAIL_FROM` | Transactional email for verification/reset (optional locally) |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL (storage) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase public anon key |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (server-only, storage admin) |
| `DATABASE_URL` | Runtime Postgres connection string (Transaction Pooler, port `6543`) |
| `MIGRATION_DATABASE_URL` | Direct/session Postgres connection string for Drizzle migrations (port `5432`) |
| `DATABASE_URL_TEST` | Isolated test database URL for DB integration tests |
| `NEXT_PUBLIC_APP_URL` | App base URL (e.g., `http://localhost:3000`) |
| `NEXT_PUBLIC_SCAFFOLDS_ENABLED` | Set to `"true"` only for local UI work on Sprint 2–4 scaffolds (`"false"` otherwise) |

### 3. Set up Supabase Storage & Database

1. Create the following **private** buckets in Supabase Storage (see [docs/storage-buckets.md](docs/storage-buckets.md)):
   - `avatars` (max 2 MB)
   - `portfolio-thumbnails` (max 5 MB)
   - `verification-evidence` (max 5 MB)
2. Apply Drizzle migrations against `MIGRATION_DATABASE_URL`:

```bash
npm run db:migrate
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Available Scripts

Run these from inside `creatormanch/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run test` | Run Vitest unit and integration tests |
| `npm run test:watch` | Run Vitest in watch mode |
| `npm run test:e2e` | Run Playwright end-to-end tests |
| `npm run gate` | Run full verification (`lint`, `tsc --noEmit`, `test`, `test:e2e`, `build`) |
| `npm run db:generate` | Generate Drizzle SQL migrations from `src/db/schema.ts` |
| `npm run db:migrate` | Apply Drizzle migrations |
| `npm run db:push` | Push schema directly to the database |
| `npm run db:studio` | Open Drizzle Studio |

---

## Project Structure

```text
creatormanch/
├── docs/                  # Architecture, storage, migration, and sprint checklists
├── drizzle/               # SQL migrations and RLS policies
├── e2e/                   # Playwright end-to-end tests
├── public/                # Static assets
└── src/
    ├── app/
    │   ├── (auth)/        # Login, signup, password reset, onboarding
    │   ├── (marketing)/   # Landing page
    │   ├── (public-profile)/ # Public creator media kit (/[username])
    │   ├── (workspace)/   # Authenticated creator, brand, deal, report, and settings routes
    │   └── api/           # Better Auth catch-all & webhook handlers
    ├── components/        # UI primitives (shadcn/ui) and feature views
    ├── db/                # Drizzle schema, client, and DB integrity tests
    ├── features/          # Domain logic, server actions, and Zod schemas
    ├── lib/               # Auth helpers, DAL, money utilities, storage, feature flags
    └── scripts/           # Operational scripts (e.g., user suspension)
```

---

## Additional Documentation

- [docs/storage-buckets.md](docs/storage-buckets.md) — Private bucket rules and signed URL guidelines
- [docs/migration-branches.md](docs/migration-branches.md) — Database migration workflow
- [docs/sprint1-founder-checklist.md](docs/sprint1-founder-checklist.md) — Better Auth, OAuth, Resend, and pilot setup checklist
- [docs/sprint1-hardening-report.md](docs/sprint1-hardening-report.md) — Security hardening and readiness summary
