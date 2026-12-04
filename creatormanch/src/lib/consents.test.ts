import { describe, expect, it } from "vitest";

import { hasCompletedConsents } from "@/lib/consents";
import { PRIVACY_VERSION, TERMS_VERSION } from "@/lib/legal";

describe("hasCompletedConsents", () => {
  it("rejects missing or stale consents (OAuth bypass prevention)", () => {
    expect(hasCompletedConsents(null)).toBe(false);
    expect(
      hasCompletedConsents({
        termsVersion: null,
        termsAcceptedAt: null,
        privacyVersion: null,
        privacyAcceptedAt: null,
        isAdultConfirmed: false,
      }),
    ).toBe(false);
    expect(
      hasCompletedConsents({
        termsVersion: "old",
        termsAcceptedAt: new Date(),
        privacyVersion: PRIVACY_VERSION,
        privacyAcceptedAt: new Date(),
        isAdultConfirmed: true,
      }),
    ).toBe(false);
  });

  it("accepts current versioned terms, privacy, and adult confirmation", () => {
    expect(
      hasCompletedConsents({
        termsVersion: TERMS_VERSION,
        termsAcceptedAt: new Date(),
        privacyVersion: PRIVACY_VERSION,
        privacyAcceptedAt: new Date(),
        isAdultConfirmed: true,
      }),
    ).toBe(true);
  });
});
