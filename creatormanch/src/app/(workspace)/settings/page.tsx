import { redirect } from "next/navigation";

import { SettingsPrivacyPanel } from "@/features/moderation/settings-privacy-panel";
import { getAuthenticatedUser } from "@/lib/dal";
import { signOut } from "@/features/auth/actions";

export default async function SettingsPage() {
  const session = await getAuthenticatedUser();
  if (!session) {
    redirect("/login?next=/settings");
  }

  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 px-6 py-10">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-cm-indigo">
          Settings
        </h1>
        <p className="text-muted-foreground">
          Privacy controls, data requests, and account session.
        </p>
      </div>
      <SettingsPrivacyPanel
        email={session.email}
        status={session.appUser?.accountStatus ?? "active"}
      />
      <form action={signOut}>
        <button
          type="submit"
          className="text-sm font-medium text-cm-royal underline"
        >
          Log out
        </button>
      </form>
    </div>
  );
}
