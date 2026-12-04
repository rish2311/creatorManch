import { randomUUID } from "node:crypto";

import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { afterAll, describe, expect, it } from "vitest";

import * as schema from "@/db/schema";
import { creatorProfiles, users } from "@/db/schema";

const testUrl = process.env.DATABASE_URL_TEST ?? "";
const looksReal =
  Boolean(testUrl) &&
  !testUrl.includes("[your-project-ref]") &&
  !testUrl.includes("your-password") &&
  !testUrl.includes("localhost:5432/postgres_test_placeholder");

const describeDb = looksReal ? describe : describe.skip;

describeDb("database integrity (isolated DATABASE_URL_TEST)", () => {
  const client = postgres(testUrl, { prepare: false, max: 1 });
  const db = drizzle(client, { schema });

  afterAll(async () => {
    await client.end({ timeout: 5 });
  });

  it("enforces unique username under concurrent inserts", async () => {
    const userA = randomUUID();
    const userB = randomUUID();
    const username = `u_${randomUUID().replace(/-/g, "").slice(0, 12)}`;

    await db.insert(users).values([
      {
        id: userA,
        email: `${userA}@example.com`,
        fullName: "User A",
        onboardingStep: "complete",
        activeRole: "creator",
        isAdultConfirmed: true,
      },
      {
        id: userB,
        email: `${userB}@example.com`,
        fullName: "User B",
        onboardingStep: "complete",
        activeRole: "creator",
        isAdultConfirmed: true,
      },
    ]);

    const results = await Promise.allSettled([
      db.insert(creatorProfiles).values({
        userId: userA,
        username,
        isPublished: false,
      }),
      db.insert(creatorProfiles).values({
        userId: userB,
        username,
        isPublished: false,
      }),
    ]);

    const fulfilled = results.filter((r) => r.status === "fulfilled").length;
    const rejected = results.filter((r) => r.status === "rejected").length;
    expect(fulfilled).toBe(1);
    expect(rejected).toBe(1);

    await db
      .delete(creatorProfiles)
      .where(eq(creatorProfiles.username, username));
    await db.delete(users).where(eq(users.id, userA));
    await db.delete(users).where(eq(users.id, userB));
  });

  it("enforces unique creator_profiles.user_id (no duplicate profiles)", async () => {
    const userId = randomUUID();
    await db.insert(users).values({
      id: userId,
      email: `${userId}@example.com`,
      fullName: "Dup User",
      onboardingStep: "complete",
      activeRole: "creator",
      isAdultConfirmed: true,
    });

    await db.insert(creatorProfiles).values({
      userId,
      username: `dup_${userId.slice(0, 8)}`,
      isPublished: false,
    });

    await expect(
      db.insert(creatorProfiles).values({
        userId,
        username: `dup2_${userId.slice(0, 8)}`,
        isPublished: false,
      }),
    ).rejects.toBeTruthy();

    await db.delete(creatorProfiles).where(eq(creatorProfiles.userId, userId));
    await db.delete(users).where(eq(users.id, userId));
  });
});
