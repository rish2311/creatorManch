import { Suspense } from "react";
import { redirect } from "next/navigation";

import { OnboardingClient } from "@/features/onboarding/onboarding-client";
import { hasCompletedConsents } from "@/lib/consents";
import { getAuthenticatedUser } from "@/lib/dal";

async function OnboardingContent() {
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

export default function OnboardingPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center px-6 py-12 text-muted-foreground">
          Loading onboarding…
        </main>
      }
    >
      <OnboardingContent />
    </Suspense>
  );
}
