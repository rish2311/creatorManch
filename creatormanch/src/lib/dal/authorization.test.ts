import { describe, expect, it } from "vitest";

import { AuthError } from "@/lib/auth/errors";
import { hasCompletedConsents } from "@/lib/consents";

describe("DAL authorization errors", () => {
  it("uses fail-closed error codes including consents", () => {
    expect(new AuthError("x", "UNAUTHENTICATED").code).toBe("UNAUTHENTICATED");
    expect(new AuthError("x", "SUSPENDED").code).toBe("SUSPENDED");
    expect(new AuthError("x", "CONSENTS_REQUIRED").code).toBe(
      "CONSENTS_REQUIRED",
    );
    expect(new AuthError("x", "ONBOARDING_REQUIRED").code).toBe(
      "ONBOARDING_REQUIRED",
    );
    expect(new AuthError("x", "FORBIDDEN").code).toBe("FORBIDDEN");
    expect(new AuthError("x", "MISCONFIGURED").code).toBe("MISCONFIGURED");
  });

  it("treats incomplete consents as blocking for workspace progression", () => {
    expect(
      hasCompletedConsents({
        termsVersion: null,
        termsAcceptedAt: null,
        privacyVersion: null,
        privacyAcceptedAt: null,
        isAdultConfirmed: false,
      }),
    ).toBe(false);
  });
});
