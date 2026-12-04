"use server";

import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

import { db } from "@/db";
import { brandProfiles, creatorProfiles, users } from "@/db/schema";
import {
  brandBasicsSchema,
  creatorBasicsSchema,
  roleSchema,
} from "@/features/onboarding/schemas";
import { AuthError } from "@/lib/auth/errors";
import {
  requireAuthenticatedUser,
  requireConsentedUser,
} from "@/lib/dal";
import { PRIVACY_VERSION, TERMS_VERSION } from "@/lib/legal";

export type OnboardingActionState = {
  error?: string;
};

function isNextRedirect(error: unknown): boolean {
  return (
    !!error &&
    typeof error === "object" &&
    "digest" in error &&
    String((error as { digest?: string }).digest).startsWith("NEXT_REDIRECT")
  );
}

function toActionError(error: unknown): OnboardingActionState {
  if (error instanceof AuthError) {
    return { error: error.message };
  }
  return { error: "Something went wrong. Please try again." };
}

/**
 * Idempotency: update users row by primary key with current legal versions.
 * Safe to resubmit.
 */
export async function acceptConsents(
  _prev: OnboardingActionState,
  formData: FormData,
): Promise<OnboardingActionState> {
  try {
    const session = await requireAuthenticatedUser();
    const acceptTerms = formData.get("acceptTerms") === "on";
    const acceptPrivacy = formData.get("acceptPrivacy") === "on";
    const isAdult = formData.get("isAdult") === "on";
    const marketingConsent = formData.get("marketingConsent") === "on";

    if (!acceptTerms || !acceptPrivacy || !isAdult) {
      return {
        error: "You must accept Terms, Privacy Notice, and adult confirmation.",
      };
    }

    const now = new Date();
    await db
      .update(users)
      .set({
        termsVersion: TERMS_VERSION,
        termsAcceptedAt: now,
        privacyVersion: PRIVACY_VERSION,
        privacyAcceptedAt: now,
        isAdultConfirmed: true,
        adultConfirmedAt: now,
        marketingConsentAt: marketingConsent ? now : null,
        updatedAt: now,
      })
      .where(eq(users.id, session.authUserId));

    redirect("/onboarding");
  } catch (error) {
    if (isNextRedirect(error)) {
      throw error;
    }
    return toActionError(error);
  }
}

/**
 * Idempotency: unique users.id + no-op when activeRole already set.
 * Consents required before role selection (server-enforced).
 */
export async function selectRole(
  _prev: OnboardingActionState,
  formData: FormData,
): Promise<OnboardingActionState> {
  try {
    const session = await requireConsentedUser();

    if (session.appUser.activeRole) {
      redirect("/onboarding");
    }

    const parsed = roleSchema.safeParse({ role: formData.get("role") });
    if (!parsed.success) {
      return { error: "Choose a valid role." };
    }

    await db.transaction(async (tx) => {
      const current = await tx
        .select()
        .from(users)
        .where(eq(users.id, session.authUserId))
        .limit(1);

      if (!current[0] || current[0].activeRole) {
        return;
      }

      await tx
        .update(users)
        .set({
          activeRole: parsed.data.role,
          onboardingStep: "profile_pending",
          updatedAt: new Date(),
        })
        .where(eq(users.id, session.authUserId));
    });

    redirect("/onboarding");
  } catch (error) {
    if (isNextRedirect(error)) {
      throw error;
    }
    return toActionError(error);
  }
}

/**
 * Idempotency: unique creator_profiles.user_id — existing row skips insert.
 */
export async function completeCreatorBasics(
  _prev: OnboardingActionState,
  formData: FormData,
): Promise<OnboardingActionState> {
  try {
    const session = await requireConsentedUser();
    if (session.appUser.activeRole !== "creator") {
      return { error: "Creator role required for this step." };
    }
    if (session.appUser.onboardingStep === "complete") {
      redirect("/media-kit");
    }

    const parsed = creatorBasicsSchema.safeParse({
      username: formData.get("username"),
      fullName: formData.get("fullName"),
    });
    if (!parsed.success) {
      return {
        error: parsed.error.issues[0]?.message ?? "Invalid profile details.",
      };
    }

    try {
      await db.transaction(async (tx) => {
        const existing = await tx
          .select()
          .from(creatorProfiles)
          .where(eq(creatorProfiles.userId, session.authUserId))
          .limit(1);

        if (existing[0]) {
          await tx
            .update(users)
            .set({
              fullName: parsed.data.fullName,
              onboardingStep: "complete",
              updatedAt: new Date(),
            })
            .where(eq(users.id, session.authUserId));
          return;
        }

        await tx.insert(creatorProfiles).values({
          userId: session.authUserId,
          username: parsed.data.username,
          isPublished: false,
        });

        await tx
          .update(users)
          .set({
            fullName: parsed.data.fullName,
            onboardingStep: "complete",
            updatedAt: new Date(),
          })
          .where(eq(users.id, session.authUserId));
      });
    } catch {
      return { error: "Username may already be taken. Try another." };
    }

    redirect("/media-kit");
  } catch (error) {
    if (isNextRedirect(error)) {
      throw error;
    }
    return toActionError(error);
  }
}

/**
 * Idempotency: unique brand_profiles.user_id — existing row skips insert.
 */
export async function completeBrandBasics(
  _prev: OnboardingActionState,
  formData: FormData,
): Promise<OnboardingActionState> {
  try {
    const session = await requireConsentedUser();
    if (session.appUser.activeRole !== "brand") {
      return { error: "Brand role required for this step." };
    }
    if (session.appUser.onboardingStep === "complete") {
      redirect("/home");
    }

    const parsed = brandBasicsSchema.safeParse({
      brandName: formData.get("brandName"),
      handle: formData.get("handle"),
      websiteUrl: formData.get("websiteUrl") || "",
      category: formData.get("category") || undefined,
    });
    if (!parsed.success) {
      return { error: "Check brand name and handle." };
    }

    try {
      await db.transaction(async (tx) => {
        const existing = await tx
          .select()
          .from(brandProfiles)
          .where(eq(brandProfiles.userId, session.authUserId))
          .limit(1);

        if (!existing[0]) {
          await tx.insert(brandProfiles).values({
            userId: session.authUserId,
            brandName: parsed.data.brandName,
            handle: parsed.data.handle,
            websiteUrl: parsed.data.websiteUrl || null,
            category: parsed.data.category || null,
          });
        }

        await tx
          .update(users)
          .set({
            fullName: parsed.data.brandName,
            onboardingStep: "complete",
            updatedAt: new Date(),
          })
          .where(eq(users.id, session.authUserId));
      });
    } catch {
      return { error: "Handle may already be taken. Try another." };
    }

    redirect("/home");
  } catch (error) {
    if (isNextRedirect(error)) {
      throw error;
    }
    return toActionError(error);
  }
}
