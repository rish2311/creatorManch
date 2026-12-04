import { redirect } from "next/navigation";

import { OnboardingClient } from "@/features/onboarding/onboarding-client";
import { hasCompletedConsents } from "@/lib/consents";
import { getAuthenticatedUser } from "@/lib/dal";

export default async function OnboardingPage() {
  const session = await getAuthenticatedUser();

  if (!session) {
    redirect("/login?next=/onboarding");
  }

  if (!session.appUser) {
    redirect("/login?error=missing_profile");
  }

  if (session.appUser.accountStatus === "suspended") {
    redirect("/login?error=suspended");
  }

  const consentsComplete = hasCompletedConsents(session.appUser);

  if (
    consentsComplete &&
    session.appUser.onboardingStep === "complete"
  ) {
    redirect(
      session.appUser.activeRole === "brand" ? "/home" : "/media-kit",
    );
  }

  return (
    <OnboardingClient
      step={session.appUser.onboardingStep}
      role={session.appUser.activeRole}
      fullName={session.appUser.fullName}
      consentsComplete={consentsComplete}
    />
  );
}
