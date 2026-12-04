import { describe, expect, it } from "vitest";

import { computeCompleteness } from "@/features/media-kit/completeness";

describe("media kit completeness", () => {
  it("reports missing fields for unpublished drafts", () => {
    const result = computeCompleteness({
      headline: null,
      bio: null,
      city: null,
      niches: [],
      languages: [],
      socialCount: 0,
      packageCount: 0,
    });

    expect(result.percent).toBe(0);
    expect(result.missing).toContain("Headline");
    expect(result.missing).toContain("Package");
  });
});
