import "server-only";

import { and, asc, desc, eq } from "drizzle-orm";

import { db } from "@/db";
import {
  brandProfiles,
  campaigns,
  creatorPackages,
  creatorPortfolio,
  creatorProfiles,
  creatorSocialAccounts,
  deals,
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
  const normalized = username.trim().toLowerCase();
  if (!normalized || normalized.includes(".")) {
    return null;
  }

  const rows = await db
    .select({
      profile: creatorProfiles,
      owner: users,
    })
    .from(creatorProfiles)
    .innerJoin(users, eq(users.id, creatorProfiles.userId))
    .where(
      and(
        eq(creatorProfiles.username, normalized),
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

export async function getCreatorDashboardData(userId: string) {
  const kit = await getCreatorMediaKitByUserId(userId);
  if (!kit) {
    return null;
  }

  const [creatorDeals, activeCampaigns] = await Promise.all([
    db
      .select({
        id: deals.id,
        stage: deals.stage,
        agreedAmountPaise: deals.agreedAmountPaise,
        deadline: deals.deadline,
        createdAt: deals.createdAt,
        campaignTitle: campaigns.title,
        brandName: brandProfiles.brandName,
      })
      .from(deals)
      .innerJoin(campaigns, eq(campaigns.id, deals.campaignId))
      .innerJoin(brandProfiles, eq(brandProfiles.id, deals.brandId))
      .where(eq(deals.creatorId, kit.profile.id))
      .orderBy(asc(deals.deadline)),
    db
      .select({
        id: campaigns.id,
        title: campaigns.title,
        niche: campaigns.niche,
        targetCity: campaigns.targetCity,
        totalBudgetPaise: campaigns.totalBudgetPaise,
        deliverableSummary: campaigns.deliverableSummary,
        brandName: brandProfiles.brandName,
      })
      .from(campaigns)
      .innerJoin(brandProfiles, eq(brandProfiles.id, campaigns.brandId))
      .where(eq(campaigns.status, "active"))
      .orderBy(desc(campaigns.createdAt))
      .limit(3),
  ]);

  return {
    kit,
    deals: creatorDeals,
    activeCampaigns,
  };
}

