import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import {
  accountDataRequests,
  brandProfiles,
  creatorProfiles,
  userReports,
  users,
} from "@/db/schema";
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

type AppUserRow = typeof users.$inferSelect;

function buildConsentPatch(
  existing: AppUserRow,
  input: EnsureUserInput,
  now: Date,
): Partial<typeof users.$inferInsert> {
  const patch: Partial<typeof users.$inferInsert> = {
    updatedAt: now,
  };

  if (input.email && input.email !== existing.email) {
    patch.email = input.email;
  }
  if (input.fullName?.trim() && input.fullName.trim() !== existing.fullName) {
    patch.fullName = input.fullName.trim();
  }
  if (input.termsAccepted && !existing.termsAcceptedAt) {
    patch.termsVersion = TERMS_VERSION;
    patch.termsAcceptedAt = now;
  }
  if (input.privacyAccepted && !existing.privacyAcceptedAt) {
    patch.privacyVersion = PRIVACY_VERSION;
    patch.privacyAcceptedAt = now;
  }
  if (input.isAdultConfirmed && !existing.isAdultConfirmed) {
    patch.isAdultConfirmed = true;
    patch.adultConfirmedAt = now;
  }
  if (input.marketingConsent && !existing.marketingConsentAt) {
    patch.marketingConsentAt = now;
  }

  return patch;
}

/**
 * Better Auth may mint a new UUID while a legacy `users` row already exists
 * for the same email. Ownership checks use authUserId, so rekey the app row
 * (and direct FKs) onto the auth id.
 */
async function rekeyAppUserToAuthId(
  existing: AppUserRow,
  authId: string,
): Promise<AppUserRow> {
  if (existing.id === authId) {
    return existing;
  }

  const tempEmail = `${existing.email}__rekey__${authId.slice(0, 8)}`;

  return db.transaction(async (tx) => {
    await tx.insert(users).values({
      ...existing,
      id: authId,
      email: tempEmail,
      updatedAt: new Date(),
    });

    await tx
      .update(creatorProfiles)
      .set({ userId: authId })
      .where(eq(creatorProfiles.userId, existing.id));
    await tx
      .update(brandProfiles)
      .set({ userId: authId })
      .where(eq(brandProfiles.userId, existing.id));
    await tx
      .update(userReports)
      .set({ reporterUserId: authId })
      .where(eq(userReports.reporterUserId, existing.id));
    await tx
      .update(userReports)
      .set({ targetUserId: authId })
      .where(eq(userReports.targetUserId, existing.id));
    await tx
      .update(accountDataRequests)
      .set({ userId: authId })
      .where(eq(accountDataRequests.userId, existing.id));

    await tx.delete(users).where(eq(users.id, existing.id));

    const [linked] = await tx
      .update(users)
      .set({ email: existing.email, updatedAt: new Date() })
      .where(eq(users.id, authId))
      .returning();

    return linked!;
  });
}

async function applyPatch(
  row: AppUserRow,
  input: EnsureUserInput,
): Promise<AppUserRow> {
  const now = new Date();
  const patch = buildConsentPatch(row, input, now);
  if (Object.keys(patch).length <= 1) {
    return row;
  }

  const [updated] = await db
    .update(users)
    .set(patch)
    .where(eq(users.id, row.id))
    .returning();
  return updated ?? row;
}

/** Idempotent upsert of application user row after Auth succeeds. */
export async function ensureAppUser(input: EnsureUserInput) {
  const existing = await db
    .select()
    .from(users)
    .where(eq(users.id, input.id))
    .limit(1);

  if (existing[0]) {
    return applyPatch(existing[0], input);
  }

  const byEmail = await db
    .select()
    .from(users)
    .where(eq(users.email, input.email))
    .limit(1);

  if (byEmail[0]) {
    const linked = await rekeyAppUserToAuthId(byEmail[0], input.id);
    return applyPatch(linked, input);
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

  // Race: another request inserted/rekeyed — resolve by id then email.
  const againById = await db
    .select()
    .from(users)
    .where(eq(users.id, input.id))
    .limit(1);
  if (againById[0]) {
    return againById[0];
  }

  const againByEmail = await db
    .select()
    .from(users)
    .where(eq(users.email, input.email))
    .limit(1);
  if (againByEmail[0]) {
    return rekeyAppUserToAuthId(againByEmail[0], input.id);
  }

  throw new Error("Unable to provision application user profile");
}
