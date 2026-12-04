-- Defense-in-depth: enable RLS and revoke direct PostgREST access to app tables.
-- Authoritative authz remains in the Next.js DAL + server-only Drizzle access.

ALTER TABLE "users" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "creator_profiles" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "creator_social_accounts" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "creator_portfolio" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "creator_packages" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "brand_profiles" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "user_reports" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "account_data_requests" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "campaigns" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "deals" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "brand_reviews" ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE "users" FROM anon, authenticated;
REVOKE ALL ON TABLE "creator_profiles" FROM anon, authenticated;
REVOKE ALL ON TABLE "creator_social_accounts" FROM anon, authenticated;
REVOKE ALL ON TABLE "creator_portfolio" FROM anon, authenticated;
REVOKE ALL ON TABLE "creator_packages" FROM anon, authenticated;
REVOKE ALL ON TABLE "brand_profiles" FROM anon, authenticated;
REVOKE ALL ON TABLE "user_reports" FROM anon, authenticated;
REVOKE ALL ON TABLE "account_data_requests" FROM anon, authenticated;
REVOKE ALL ON TABLE "campaigns" FROM anon, authenticated;
REVOKE ALL ON TABLE "deals" FROM anon, authenticated;
REVOKE ALL ON TABLE "brand_reviews" FROM anon, authenticated;

-- No permissive policies for anon/authenticated: browser clients must not query these tables.
