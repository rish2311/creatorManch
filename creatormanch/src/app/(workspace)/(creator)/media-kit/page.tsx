import { redirect } from "next/navigation";

import { MediaKitEditor } from "@/components/media-kit/media-kit-editor";
import { computeCompleteness } from "@/features/media-kit/completeness";
import { getCreatorMediaKitByUserId } from "@/features/media-kit/queries";
import { requireCreator } from "@/lib/dal";
import { createSignedObjectUrl } from "@/lib/storage/private";

export default async function CreatorMediaKitEditorPage() {
  const session = await requireCreator().catch(() => null);
  if (!session) {
    redirect("/login?next=/media-kit");
  }

  const kit = await getCreatorMediaKitByUserId(session.authUserId);
  if (!kit) {
    redirect("/onboarding");
  }

  const avatarUrl =
    kit.owner?.avatarStorageBucket && kit.owner.avatarStorageKey
      ? await createSignedObjectUrl({
          bucket: kit.owner.avatarStorageBucket,
          key: kit.owner.avatarStorageKey,
        })
      : null;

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
