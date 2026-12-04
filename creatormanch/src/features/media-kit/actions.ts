"use server";

import { and, eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

import { db } from "@/db";
import {
  creatorPackages,
  creatorPortfolio,
  creatorProfiles,
  creatorSocialAccounts,
  users,
} from "@/db/schema";
import {
  emptyToNullNumber,
  packageSchema,
  portfolioItemSchema,
  profileUpdateSchema,
  socialAccountSchema,
} from "@/features/media-kit/schemas";
import { requireCreator } from "@/lib/dal";
import { inrToPaise } from "@/lib/money";
import {
  createSignedObjectUrl,
  removePrivateObject,
  uploadPrivateImage,
} from "@/lib/storage/private";

export type MediaKitActionState = {
  error?: string;
  success?: string;
};

async function requireOwnedProfile() {
  const session = await requireCreator();
  const rows = await db
    .select()
    .from(creatorProfiles)
    .where(eq(creatorProfiles.userId, session.authUserId))
    .limit(1);
  if (!rows[0]) {
    throw new Error("Creator profile missing");
  }
  return { session, profile: rows[0] };
}

function csvToList(value: FormDataEntryValue | null) {
  if (!value || typeof value !== "string") {
    return [];
  }
  return value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
}

export async function updateMediaKitProfile(
  _prev: MediaKitActionState,
  formData: FormData,
): Promise<MediaKitActionState> {
  try {
    const { profile } = await requireOwnedProfile();
    const parsed = profileUpdateSchema.safeParse({
      username: formData.get("username"),
      headline: formData.get("headline") || "",
      bio: formData.get("bio") || "",
      city: formData.get("city") || "",
      languages: csvToList(formData.get("languages")),
      niches: csvToList(formData.get("niches")),
      avgEngagementRate: emptyToNullNumber(formData.get("avgEngagementRate")),
      topAudienceCity: formData.get("topAudienceCity") || null,
      topAudienceCityPct: emptyToNullNumber(formData.get("topAudienceCityPct")),
      femaleAudiencePct: emptyToNullNumber(formData.get("femaleAudiencePct")),
    });

    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message ?? "Invalid profile" };
    }

    const previousUsername = profile.username;
    await db
      .update(creatorProfiles)
      .set({
        username: parsed.data.username,
        headline: parsed.data.headline || null,
        bio: parsed.data.bio || null,
        city: parsed.data.city || null,
        languages: parsed.data.languages,
        niches: parsed.data.niches,
        avgEngagementRate:
          parsed.data.avgEngagementRate == null
            ? null
            : String(parsed.data.avgEngagementRate),
        topAudienceCity: parsed.data.topAudienceCity || null,
        topAudienceCityPct: parsed.data.topAudienceCityPct,
        femaleAudiencePct: parsed.data.femaleAudiencePct,
        updatedAt: new Date(),
      })
      .where(eq(creatorProfiles.id, profile.id));

    revalidatePath("/media-kit");
    revalidatePath("/dashboard");
    revalidatePath(`/${previousUsername}`);
    revalidatePath(`/${parsed.data.username}`);
    return { success: "Profile saved." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Could not save profile",
    };
  }
}

export async function upsertSocialAccount(
  _prev: MediaKitActionState,
  formData: FormData,
): Promise<MediaKitActionState> {
  try {
    const { profile } = await requireOwnedProfile();
    const parsed = socialAccountSchema.safeParse({
      platform: formData.get("platform"),
      profileUrl: formData.get("profileUrl"),
      handle: formData.get("handle") || "",
      followerCount: emptyToNullNumber(formData.get("followerCount")),
    });
    if (!parsed.success) {
      return { error: "Invalid social account" };
    }

    const existing = await db
      .select()
      .from(creatorSocialAccounts)
      .where(
        and(
          eq(creatorSocialAccounts.creatorId, profile.id),
          eq(creatorSocialAccounts.platform, parsed.data.platform),
        ),
      )
      .limit(1);

    if (existing[0]) {
      await db
        .update(creatorSocialAccounts)
        .set({
          profileUrl: parsed.data.profileUrl,
          handle: parsed.data.handle || null,
          followerCount: parsed.data.followerCount ?? null,
          updatedAt: new Date(),
        })
        .where(eq(creatorSocialAccounts.id, existing[0].id));
    } else {
      await db.insert(creatorSocialAccounts).values({
        creatorId: profile.id,
        platform: parsed.data.platform,
        profileUrl: parsed.data.profileUrl,
        handle: parsed.data.handle || null,
        followerCount: parsed.data.followerCount ?? null,
      });
    }

    revalidatePath("/media-kit");
    revalidatePath("/dashboard");
    return { success: "Social account saved." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Could not save social",
    };
  }
}

export async function addPortfolioItem(
  _prev: MediaKitActionState,
  formData: FormData,
): Promise<MediaKitActionState> {
  try {
    const { session, profile } = await requireOwnedProfile();
    const parsed = portfolioItemSchema.safeParse({
      title: formData.get("title"),
      externalUrl: formData.get("externalUrl"),
      viewCount: emptyToNullNumber(formData.get("viewCount")),
      sortOrder: Number(formData.get("sortOrder") || 0),
      isFeatured: formData.get("isFeatured") === "on",
    });
    if (!parsed.success) {
      return { error: "Invalid portfolio item" };
    }

    let thumbnailBucket: string | null = null;
    let thumbnailKey: string | null = null;
    const file = formData.get("thumbnail");
    if (file instanceof File && file.size > 0) {
      const uploaded = await uploadPrivateImage({
        userId: session.authUserId,
        file,
        kind: "portfolio",
      });
      thumbnailBucket = uploaded.bucket;
      thumbnailKey = uploaded.key;
    }

    await db.insert(creatorPortfolio).values({
      creatorId: profile.id,
      title: parsed.data.title,
      externalUrl: parsed.data.externalUrl,
      viewCount: parsed.data.viewCount ?? null,
      sortOrder: parsed.data.sortOrder,
      isFeatured: parsed.data.isFeatured,
      thumbnailBucket,
      thumbnailKey,
    });

    revalidatePath("/media-kit");
    revalidatePath("/dashboard");
    return { success: "Portfolio item added." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Could not add portfolio",
    };
  }
}

export async function addPackage(
  _prev: MediaKitActionState,
  formData: FormData,
): Promise<MediaKitActionState> {
  try {
    const { profile } = await requireOwnedProfile();
    const deliverablesRaw = String(formData.get("deliverablesJson") || "[]");
    let deliverables: unknown = [];
    try {
      deliverables = JSON.parse(deliverablesRaw);
    } catch {
      return { error: "Deliverables must be valid JSON" };
    }

    const parsed = packageSchema.safeParse({
      title: formData.get("title"),
      description: formData.get("description"),
      priceInr: Number(formData.get("priceInr")),
      deliveryDays: Number(formData.get("deliveryDays")),
      revisionsIncluded: Number(formData.get("revisionsIncluded") || 1),
      usageRights: formData.get("usageRights"),
      deliverables,
      isActive: formData.get("isActive") !== "off",
    });
    if (!parsed.success) {
      return { error: parsed.error.issues[0]?.message ?? "Invalid package" };
    }

    await db.insert(creatorPackages).values({
      creatorId: profile.id,
      title: parsed.data.title,
      description: parsed.data.description,
      pricePaise: inrToPaise(parsed.data.priceInr),
      deliveryDays: parsed.data.deliveryDays,
      revisionsIncluded: parsed.data.revisionsIncluded,
      usageRights: parsed.data.usageRights,
      deliverables: parsed.data.deliverables,
      isActive: parsed.data.isActive,
    });

    revalidatePath("/media-kit");
    revalidatePath("/dashboard");
    return { success: "Package added." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Could not add package",
    };
  }
}

export async function uploadAvatar(
  _prev: MediaKitActionState,
  formData: FormData,
): Promise<MediaKitActionState> {
  try {
    const { session } = await requireOwnedProfile();
    const file = formData.get("avatar");
    if (!(file instanceof File) || file.size === 0) {
      return { error: "Choose an image file" };
    }

    const previousBucket = session.appUser.avatarStorageBucket;
    const previousKey = session.appUser.avatarStorageKey;

    const uploaded = await uploadPrivateImage({
      userId: session.authUserId,
      file,
      kind: "avatar",
    });

    await db
      .update(users)
      .set({
        avatarStorageBucket: uploaded.bucket,
        avatarStorageKey: uploaded.key,
        updatedAt: new Date(),
      })
      .where(eq(users.id, session.authUserId));

    // Delete previous object only after the new DB reference is committed.
    if (
      previousBucket &&
      previousKey &&
      (previousBucket !== uploaded.bucket || previousKey !== uploaded.key)
    ) {
      await removePrivateObject({
        bucket: previousBucket,
        key: previousKey,
      });
    }

    revalidatePath("/media-kit");
    revalidatePath("/dashboard");
    return { success: "Avatar uploaded." };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Avatar upload failed",
    };
  }
}

export async function setPublishState(publish: boolean): Promise<MediaKitActionState> {
  try {
    const { profile, session } = await requireOwnedProfile();
    if (publish) {
      if (!profile.headline || !profile.city || profile.niches.length === 0) {
        return {
          error: "Add headline, city, and niches before publishing.",
        };
      }
      const packages = await db
        .select()
        .from(creatorPackages)
        .where(
          and(
            eq(creatorPackages.creatorId, profile.id),
            eq(creatorPackages.isActive, true),
          ),
        )
        .limit(1);
      if (!packages[0]) {
        return { error: "Add at least one active package before publishing." };
      }
    }

    await db
      .update(creatorProfiles)
      .set({
        isPublished: publish,
        publishedAt: publish ? new Date() : null,
        updatedAt: new Date(),
      })
      .where(eq(creatorProfiles.id, profile.id));

    revalidatePath("/media-kit");
    revalidatePath("/dashboard");
    revalidatePath(`/${profile.username}`);
    if (session.appUser) {
      revalidatePath(`/${profile.username}`);
    }
    return {
      success: publish ? "Media kit published." : "Media kit unpublished.",
    };
  } catch (error) {
    return {
      error: error instanceof Error ? error.message : "Publish update failed",
    };
  }
}

export async function getOwnerAvatarSignedUrl() {
  const { session } = await requireOwnedProfile();
  if (
    !session.appUser?.avatarStorageBucket ||
    !session.appUser.avatarStorageKey
  ) {
    return null;
  }
  return createSignedObjectUrl({
    bucket: session.appUser.avatarStorageBucket,
    key: session.appUser.avatarStorageKey,
  });
}
