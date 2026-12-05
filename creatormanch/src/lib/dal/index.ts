import "server-only";

import { eq } from "drizzle-orm";
import { headers } from "next/headers";
import { io } from "next/cache";

import { db } from "@/db";
import { users } from "@/db/schema";
import { ensureAppUser } from "@/features/auth/ensure-user";
import { auth } from "@/lib/auth";
import { AuthError } from "@/lib/auth/errors";
import { hasCompletedConsents } from "@/lib/consents";

export type AppUser = typeof users.$inferSelect;

async function loadAppUser(userId: string): Promise<AppUser | null> {
  try {
    const rows = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error("[dal] loadAppUser failed:", error);
    throw new AuthError(
      "Unable to verify account identity",
      "MISCONFIGURED",
    );
  }
}

/** Authoritative identity — validates Better Auth session server-side. */
export async function getAuthenticatedUser(): Promise<{
  authUserId: string;
  email: string;
  authAvatarUrl: string | null;
  appUser: AppUser | null;
} | null> {
  await io();

  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return null;
    }

    const rawAvatar = session.user.image;
    const authAvatarUrl =
      typeof rawAvatar === "string" && rawAvatar.startsWith("https://")
        ? rawAvatar
        : null;

    let appUser = await loadAppUser(session.user.id);

    // Heal legacy / OAuth sessions where auth.user exists but users.id differs.
    if (!appUser && session.user.email) {
      try {
        appUser = await ensureAppUser({
          id: session.user.id,
          email: session.user.email,
          fullName: session.user.name,
        });
      } catch (error) {
        console.error("[dal] ensureAppUser heal failed:", error);
        appUser = null;
      }
    }

    return {
      authUserId: session.user.id,
      email: session.user.email ?? "",
      authAvatarUrl,
      appUser,
    };
  } catch (error) {
    if (error instanceof AuthError) {
      throw error;
    }
    throw new AuthError(
      "Unable to verify authentication",
      "MISCONFIGURED",
    );
  }
}

export async function requireAuthenticatedUser() {
  const session = await getAuthenticatedUser();
  if (!session) {
    throw new AuthError("Authentication required", "UNAUTHENTICATED");
  }
  if (!session.appUser) {
    throw new AuthError("Account record missing", "ONBOARDING_REQUIRED");
  }
  if (session.appUser.accountStatus === "suspended") {
    throw new AuthError("Account suspended", "SUSPENDED");
  }
  if (session.appUser.accountStatus === "pending_deletion") {
    throw new AuthError("Account pending deletion", "FORBIDDEN");
  }
  return session as {
    authUserId: string;
    email: string;
    authAvatarUrl: string | null;
    appUser: AppUser;
  };
}

/** Consents required before role selection or any further onboarding mutation. */
export async function requireConsentedUser() {
  const session = await requireAuthenticatedUser();
  if (!hasCompletedConsents(session.appUser)) {
    throw new AuthError(
      "Terms, privacy, and adult confirmation required",
      "CONSENTS_REQUIRED",
    );
  }
  return session;
}

export async function requireOnboardedUser() {
  const session = await requireConsentedUser();
  if (session.appUser.onboardingStep !== "complete") {
    throw new AuthError("Onboarding required", "ONBOARDING_REQUIRED");
  }
  return session;
}

export async function requireCreator() {
  const session = await requireOnboardedUser();
  if (session.appUser.activeRole !== "creator") {
    throw new AuthError("Creator role required", "FORBIDDEN");
  }
  return session;
}

export async function requireBrand() {
  const session = await requireOnboardedUser();
  if (session.appUser.activeRole !== "brand") {
    throw new AuthError("Brand role required", "FORBIDDEN");
  }
  return session;
}

export async function requireAdmin() {
  const session = await requireOnboardedUser();
  if (!session.appUser.isAdmin) {
    throw new AuthError("Admin role required", "FORBIDDEN");
  }
  return session;
}

/** Fail-closed stubs until Sprint 2/3 wire real ownership checks. */
export async function requireCampaignOwner(campaignId: string): Promise<never> {
  void campaignId;
  await requireBrand();
  throw new AuthError(
    "Campaign ownership checks are not implemented yet",
    "NOT_IMPLEMENTED",
  );
}

export async function requireDealParticipant(dealId: string): Promise<never> {
  void dealId;
  await requireOnboardedUser();
  throw new AuthError(
    "Deal participant checks are not implemented yet",
    "NOT_IMPLEMENTED",
  );
}
