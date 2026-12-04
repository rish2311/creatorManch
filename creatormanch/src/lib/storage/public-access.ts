import "server-only";

import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { creatorProfiles, users } from "@/db/schema";
import {
  createSignedObjectUrl,
  type StoredObject,
} from "@/lib/storage/private";

/**
 * Mint a short-lived signed URL only when the owning creator profile is
 * currently published and the account is active. Unpublish/suspend stops
 * new public signed URLs even if object keys are known.
 */
export async function createPublishedAssetSignedUrl(input: {
  ownerUserId: string;
  object: StoredObject;
}): Promise<string | null> {
  if (!input.object.bucket || !input.object.key) {
    return null;
  }

  const rows = await db
    .select({
      isPublished: creatorProfiles.isPublished,
      accountStatus: users.accountStatus,
    })
    .from(creatorProfiles)
    .innerJoin(users, eq(users.id, creatorProfiles.userId))
    .where(
      and(
        eq(creatorProfiles.userId, input.ownerUserId),
        eq(creatorProfiles.isPublished, true),
        eq(users.accountStatus, "active"),
      ),
    )
    .limit(1);

  if (!rows[0]) {
    return null;
  }

  return createSignedObjectUrl(input.object);
}
