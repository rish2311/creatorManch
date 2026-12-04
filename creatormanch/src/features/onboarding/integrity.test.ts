import { describe, expect, it } from "vitest";

import { creatorBasicsSchema } from "@/features/onboarding/schemas";
import { isReservedUsername } from "@/lib/reserved-usernames";

describe("onboarding integrity helpers", () => {
  it("rejects reserved usernames before DB insert", () => {
    expect(isReservedUsername("admin")).toBe(true);
    expect(creatorBasicsSchema.safeParse({
      username: "admin",
      fullName: "Admin User",
    }).success).toBe(false);
  });

  it("accepts valid creator basics payloads", () => {
    expect(
      creatorBasicsSchema.safeParse({
        username: "ananya_01",
        fullName: "Ananya",
      }).success,
    ).toBe(true);
  });
});
