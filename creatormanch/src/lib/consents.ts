import { PRIVACY_VERSION, TERMS_VERSION } from "@/lib/legal";

export type ConsentFields = {
  termsVersion: string | null;
  termsAcceptedAt: Date | null;
  privacyVersion: string | null;
  privacyAcceptedAt: Date | null;
  isAdultConfirmed: boolean;
};

/** Versioned legal + adult prerequisites required before role/onboarding progress. */
export function hasCompletedConsents(
  user: ConsentFields | null | undefined,
): boolean {
  if (!user) {
    return false;
  }

  return (
    user.termsVersion === TERMS_VERSION &&
    user.termsAcceptedAt != null &&
    user.privacyVersion === PRIVACY_VERSION &&
    user.privacyAcceptedAt != null &&
    user.isAdultConfirmed === true
  );
}
