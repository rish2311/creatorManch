import { describe, expect, it } from "vitest";

import { inrToPaise } from "@/lib/money";
import { packageSchema } from "@/features/media-kit/schemas";

describe("structured packages", () => {
  it("validates deliverables and converts to paise", () => {
    const parsed = packageSchema.parse({
      title: "Reel + Story",
      description: "1 Reel and 2 Stories",
      priceInr: 48,
      deliveryDays: 5,
      revisionsIncluded: 1,
      usageRights: "organic_only",
      deliverables: [
        { platform: "instagram", format: "reel", quantity: 1 },
        { platform: "instagram", format: "story", quantity: 2 },
      ],
      isActive: true,
    });

    expect(inrToPaise(parsed.priceInr)).toBe(4800);
    expect(parsed.deliverables).toHaveLength(2);
  });
});
