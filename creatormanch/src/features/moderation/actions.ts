"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import {
  accountDataRequests,
  creatorProfiles,
  userReports,
  users,
} from "@/db/schema";
import {
  requireAdmin,
  requireAuthenticatedUser,
  requireOnboardedUser,
} from "@/lib/dal";

export type ModerationActionState = {
  error?: string;
  success?: string;
};

export async function reportProfile(
  _prev: ModerationActionState,
  formData: FormData,
): Promise<ModerationActionState> {
  try {
    const session = await requireAuthenticatedUser();
    const username = String(formData.get("username") || "")
      .trim()
      .toLowerCase();
    const reason = String(formData.get("reason") || "").trim();
    const details = String(formData.get("details") || "").trim();

    if (!username || reason.length < 3) {
      return { error: "Provide a username and reason." };
    }

    const target = await db
      .select({
        userId: creatorProfiles.userId,
        username: creatorProfiles.username,
      })
      .from(creatorProfiles)
      .where(eq(creatorProfiles.username, username))
      .limit(1);

    if (!target[0]) {
      return { error: "Profile not found." };
    }

    await db.insert(userReports).values({
      reporterUserId: session.authUserId,
      targetUserId: target[0].userId,
      reason,
      details: details || null,
    });

    return { success: "Report submitted. Our team will review it." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Could not submit report",
    };
  }
}

export async function requestAccountExport(
  _prev: ModerationActionState = {},
): Promise<ModerationActionState> {
  void _prev;
  try {
    const session = await requireOnboardedUser();
    await db.insert(accountDataRequests).values({
      userId: session.authUserId,
      type: "export",
    });
    return {
      success:
        "Export requested. We will follow up manually during the pilot.",
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Export request failed",
    };
  }
}

export async function requestAccountDeletion(
  _prev: ModerationActionState = {},
): Promise<ModerationActionState> {
  void _prev;
  try {
    const session = await requireOnboardedUser();
    await db.transaction(async (tx) => {
      await tx.insert(accountDataRequests).values({
        userId: session.authUserId,
        type: "deletion",
      });
      await tx
        .update(users)
        .set({
          accountStatus: "pending_deletion",
          updatedAt: new Date(),
        })
        .where(eq(users.id, session.authUserId));
      await tx
        .update(creatorProfiles)
        .set({
          isPublished: false,
          publishedAt: null,
          updatedAt: new Date(),
        })
        .where(eq(creatorProfiles.userId, session.authUserId));
    });

    const profile = await db
      .select({ username: creatorProfiles.username })
      .from(creatorProfiles)
      .where(eq(creatorProfiles.userId, session.authUserId))
      .limit(1);
    if (profile[0]) {
      revalidatePath(`/${profile[0].username}`);
    }

    return {
      success:
        "Deletion requested. Your public profile is unpublished while we process it.",
    };
  } catch (error) {
    return {
      error:
        error instanceof Error ? error.message : "Deletion request failed",
    };
  }
}

/** Founder/admin suspension path — full admin UI remains Sprint 5. */
export async function suspendUser(userId: string): Promise<ModerationActionState> {
  try {
    await requireAdmin();
    await db.transaction(async (tx) => {
      await tx
        .update(users)
        .set({
          accountStatus: "suspended",
          updatedAt: new Date(),
        })
        .where(eq(users.id, userId));
      await tx
        .update(creatorProfiles)
        .set({
          isPublished: false,
          publishedAt: null,
          updatedAt: new Date(),
        })
        .where(eq(creatorProfiles.userId, userId));
    });

    const profile = await db
      .select({ username: creatorProfiles.username })
      .from(creatorProfiles)
      .where(eq(creatorProfiles.userId, userId))
      .limit(1);
    if (profile[0]) {
      revalidatePath(`/${profile[0].username}`);
    }

    return { success: "User suspended and public profile unpublished." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Suspension failed",
    };
  }
}
