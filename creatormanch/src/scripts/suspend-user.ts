/**
 * Founder CLI for account suspension until Sprint 5 admin UI ships.
 *
 * Usage:
 *   npx tsx src/scripts/suspend-user.ts <user-uuid>
 *
 * Requires DATABASE_URL and an interactive confirmation that the operator
 * is authorized. Prefer marking the caller admin in DB first.
 */
import { eq } from "drizzle-orm";

import { db } from "@/db";
import { creatorProfiles, users } from "@/db/schema";

async function main() {
  const userId = process.argv[2];
  if (!userId) {
    console.error("Usage: npx tsx src/scripts/suspend-user.ts <user-uuid>");
    process.exit(1);
  }

  await db.transaction(async (tx) => {
    await tx
      .update(users)
      .set({ accountStatus: "suspended", updatedAt: new Date() })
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

  console.log(`Suspended user ${userId} and unpublished creator profile if any.`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
