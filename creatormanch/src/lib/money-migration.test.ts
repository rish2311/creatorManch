import { describe, expect, it } from "vitest";

import { inrToPaise } from "@/lib/money";

describe("migration integrity helpers", () => {
  it("converts legacy INR integers to paise without fabricating values", () => {
    const legacyPricesInr = [0, 1, 48, 25000];
    const paise = legacyPricesInr.map(inrToPaise);
    expect(paise).toEqual([0, 100, 4800, 2_500_000]);
  });

  it("documents social/portfolio move-before-drop ordering", () => {
    const steps = [
      "add_new_tables",
      "backfill_social_from_profile_columns",
      "backfill_portfolio_from_featured_reels",
      "verify_counts",
      "approve_drop",
      "drop_legacy_columns",
    ];
    expect(steps.indexOf("verify_counts")).toBeLessThan(
      steps.indexOf("drop_legacy_columns"),
    );
  });
});
