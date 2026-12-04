import { describe, expect, it } from "vitest";

/** Mirrors publish gate used by setPublishState before flipping isPublished. */
function canPublish(profile: {
  headline: string | null;
  city: string | null;
  niches: string[];
  activePackageCount: number;
}): boolean {
  return Boolean(
    profile.headline &&
      profile.city &&
      profile.niches.length > 0 &&
      profile.activePackageCount > 0,
  );
}

describe("publication behavior", () => {
  it("blocks publish without required fields or packages", () => {
    expect(
      canPublish({
        headline: null,
        city: "Bengaluru",
        niches: ["Fashion"],
        activePackageCount: 1,
      }),
    ).toBe(false);
    expect(
      canPublish({
        headline: "Creator",
        city: "Bengaluru",
        niches: ["Fashion"],
        activePackageCount: 0,
      }),
    ).toBe(false);
  });

  it("allows publish when completeness gates pass", () => {
    expect(
      canPublish({
        headline: "Creator",
        city: "Bengaluru",
        niches: ["Fashion"],
        activePackageCount: 1,
      }),
    ).toBe(true);
  });
});
