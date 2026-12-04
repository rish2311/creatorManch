import { redirect } from "next/navigation";

import { AuthError } from "@/lib/auth/errors";
import { hasCompletedConsents } from "@/lib/consents";
import { getAuthenticatedUser } from "@/lib/dal";

/** Workspace routes use session cookies and DAL checks. */
export const instant = false;

export default async function WorkspaceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let session;
  try {
    session = await getAuthenticatedUser();
  } catch (error) {
    if (error instanceof AuthError && error.code === "MISCONFIGURED") {
      redirect("/login?error=misconfigured");
    }
    throw error;
  }

  if (!session) {
    redirect("/login");
  }

  if (!session.appUser) {
    redirect("/onboarding");
  }

  if (session.appUser.accountStatus === "suspended") {
    redirect("/login?error=suspended");
  }

  if (session.appUser.accountStatus === "pending_deletion") {
    redirect("/login?error=pending_deletion");
  }

  if (!hasCompletedConsents(session.appUser)) {
    redirect("/onboarding");
  }

  if (session.appUser.onboardingStep !== "complete") {
    redirect("/onboarding");
  }

  return <div className="min-h-screen bg-[#F5F5F8]">{children}</div>;
}
