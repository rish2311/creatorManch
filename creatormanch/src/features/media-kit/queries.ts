import "server-only";

import { and, asc, eq } from "drizzle-orm";

import { db } from "@/db";
import {
  creatorPackages,
  creatorPortfolio,
  creatorProfiles,
  creatorSocialAccounts,
  users,
} from "@/db/schema";

export async function getCreatorMediaKitByUserId(userId: string) {
  const profileRows = await db
    .select()
    .from(creatorProfiles)
    .where(eq(creatorProfiles.userId, userId))
    .limit(1);

  const profile = profileRows[0];
  if (!profile) {
    return null;
  }

  const [socialAccounts, portfolio, packages, owner] = await Promise.all([
    db
      .select()
      .from(creatorSocialAccounts)
      .where(eq(creatorSocialAccounts.creatorId, profile.id)),
    db
      .select()
      .from(creatorPortfolio)
      .where(eq(creatorPortfolio.creatorId, profile.id))
      .orderBy(asc(creatorPortfolio.sortOrder)),
    db
      .select()
      .from(creatorPackages)
      .where(eq(creatorPackages.creatorId, profile.id)),
    db.select().from(users).where(eq(users.id, userId)).limit(1),
  ]);

  return {
    profile,
    socialAccounts,
    portfolio,
    packages,
    owner: owner[0] ?? null,
  };
}

export async function getPublishedMediaKitByUsername(username: string) {
  const rows = await db
    .select({
      profile: creatorProfiles,
      owner: users,
    })
    .from(creatorProfiles)
    .innerJoin(users, eq(users.id, creatorProfiles.userId))
    .where(
      and(
        eq(creatorProfiles.username, username.toLowerCase()),
        eq(creatorProfiles.isPublished, true),
        eq(users.accountStatus, "active"),
      ),
    )
    .limit(1);

  const row = rows[0];
  if (!row) {
    return null;
  }

  const [socialAccounts, portfolio, packages] = await Promise.all([
    db
      .select()
      .from(creatorSocialAccounts)
      .where(eq(creatorSocialAccounts.creatorId, row.profile.id)),
    db
      .select()
      .from(creatorPortfolio)
      .where(eq(creatorPortfolio.creatorId, row.profile.id))
      .orderBy(asc(creatorPortfolio.sortOrder)),
    db
      .select()
      .from(creatorPackages)
      .where(
        and(
          eq(creatorPackages.creatorId, row.profile.id),
          eq(creatorPackages.isActive, true),
        ),
      ),
  ]);

  return {
    profile: row.profile,
    owner: row.owner,
    socialAccounts,
    portfolio,
    packages,
  };
}

