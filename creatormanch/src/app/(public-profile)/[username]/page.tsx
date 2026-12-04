import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getPublishedMediaKitByUsername } from "@/features/media-kit/queries";
import { PublicProfileView } from "@/features/public-profile/view";
import { createPublishedAssetSignedUrl } from "@/lib/storage/public-access";

/** Public kits read runtime params + DB — do not force instant prerender. */
export const instant = false;

type PublicProfilePageProps = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({
  params,
}: PublicProfilePageProps): Promise<Metadata> {
  const { username } = await params;
  const kit = await getPublishedMediaKitByUsername(username).catch(() => null);

  if (!kit) {
    return { title: "Profile not found · CreatorManch" };
  }

  const title = `${kit.owner.fullName} (@${kit.profile.username}) · CreatorManch`;
  const description =
    kit.profile.headline ||
    kit.profile.bio ||
    "Creator media kit on CreatorManch";

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "profile",
    },
  };
}

async function PublicProfileContent({ params }: PublicProfilePageProps) {
  const { username } = await params;
  if (!username) {
    notFound();
  }

  const kit = await getPublishedMediaKitByUsername(username);
  if (!kit) {
    notFound();
  }

  const ownerUserId = kit.owner.id;

  const avatarUrl =
    kit.owner.avatarStorageBucket && kit.owner.avatarStorageKey
      ? await createPublishedAssetSignedUrl({
          ownerUserId,
          object: {
            bucket: kit.owner.avatarStorageBucket,
            key: kit.owner.avatarStorageKey,
          },
        })
      : null;

  const portfolio = await Promise.all(
    kit.portfolio.map(async (item) => ({
      id: item.id,
      title: item.title,
      externalUrl: item.externalUrl,
      thumbnailUrl:
        item.thumbnailBucket && item.thumbnailKey
          ? await createPublishedAssetSignedUrl({
              ownerUserId,
              object: {
                bucket: item.thumbnailBucket,
                key: item.thumbnailKey,
              },
            })
          : null,
    })),
  );

  return (
    <PublicProfileView
      profile={kit.profile}
      displayName={kit.owner.fullName}
      avatarUrl={avatarUrl}
      socialAccounts={kit.socialAccounts}
      portfolio={portfolio}
      packages={kit.packages}
    />
  );
}

export default function PublicProfilePage(props: PublicProfilePageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-4xl px-6 py-12 text-muted-foreground">
          Loading media kit…
        </main>
      }
    >
      <PublicProfileContent {...props} />
    </Suspense>
  );
}
