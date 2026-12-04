import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { users } from "@/db/schema";
import { PRIVACY_VERSION, TERMS_VERSION } from "@/lib/legal";

type EnsureUserInput = {
  id: string;
  email: string;
  fullName?: string | null;
  termsAccepted?: boolean;
  privacyAccepted?: boolean;
  isAdultConfirmed?: boolean;
  marketingConsent?: boolean;
};

/** Idempotent upsert of application user row after Auth succeeds. */
export async function ensureAppUser(input: EnsureUserInput) {
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.id, input.id))
    .limit(1);

  if (existing[0]) {
    return existing[0];
  }

  const now = new Date();
  const [created] = await db
    .insert(users)
    .values({
      id: input.id,
      email: input.email,
      fullName: input.fullName?.trim() || input.email.split("@")[0] || "User",
      onboardingStep: "role_pending",
      termsVersion: input.termsAccepted ? TERMS_VERSION : null,
      termsAcceptedAt: input.termsAccepted ? now : null,
      privacyVersion: input.privacyAccepted ? PRIVACY_VERSION : null,
      privacyAcceptedAt: input.privacyAccepted ? now : null,
      isAdultConfirmed: Boolean(input.isAdultConfirmed),
      adultConfirmedAt: input.isAdultConfirmed ? now : null,
      marketingConsentAt: input.marketingConsent ? now : null,
    })
    .onConflictDoNothing()
    .returning();

  if (created) {
    return created;
  }

  const again = await db
    .select()
    .from(users)
    .where(eq(users.id, input.id))
    .limit(1);
  return again[0]!;
}
