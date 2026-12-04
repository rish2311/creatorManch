import { Suspense } from "react";
import { redirect } from "next/navigation";

import { MediaKitEditor } from "@/components/media-kit/media-kit-editor";
import { computeCompleteness } from "@/features/media-kit/completeness";
import { getCreatorMediaKitByUserId } from "@/features/media-kit/queries";
import { requireCreator } from "@/lib/dal";
import { createSignedObjectUrl } from "@/lib/storage/private";

async function MediaKitEditorContent() {
  const session = await requireCreator().catch(() => null);
  if (!session) {
    redirect("/login?next=/media-kit");
  }

  const kit = await getCreatorMediaKitByUserId(session.authUserId);
  if (!kit) {
    redirect("/onboarding");
  }

  const customAvatarUrl =
    kit.owner?.avatarStorageBucket && kit.owner.avatarStorageKey
      ? await createSignedObjectUrl({
          bucket: kit.owner.avatarStorageBucket,
          key: kit.owner.avatarStorageKey,
        }).catch(() => null)
      : null;

  const avatarUrl = customAvatarUrl ?? session.authAvatarUrl ?? null;

  const completeness = computeCompleteness({
    headline: kit.profile.headline,
    bio: kit.profile.bio,
    city: kit.profile.city,
    niches: kit.profile.niches,
    languages: kit.profile.languages,
    socialCount: kit.socialAccounts.length,
    packageCount: kit.packages.filter((pkg) => pkg.isActive).length,
  });

  return (
    <MediaKitEditor
      profile={kit.profile}
      completeness={completeness}
      packages={kit.packages}
      socialAccounts={kit.socialAccounts}
      portfolio={kit.portfolio}
      avatarUrl={avatarUrl}
    />
  );
}

export default function CreatorMediaKitEditorPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto w-full max-w-4xl px-6 py-10 text-muted-foreground">
          Loading media kit…
        </div>
      }
    >
      <MediaKitEditorContent />
    </Suspense>
  );
}
