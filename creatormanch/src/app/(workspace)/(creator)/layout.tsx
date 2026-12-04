import { Suspense } from "react";

import { CreatorSidebar } from "@/components/shared/creator-sidebar";
import { getCreatorMediaKitByUserId } from "@/features/media-kit/queries";
import { getAuthenticatedUser } from "@/lib/dal";
import { createSignedObjectUrl } from "@/lib/storage/private";

function SidebarFallback() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[210px] shrink-0 border-r border-[#E8E7EF] bg-white md:block" />
  );
}

async function CreatorSidebarWithData() {
  const session = await getAuthenticatedUser().catch(() => null);
  const kit = session?.authUserId
    ? await getCreatorMediaKitByUserId(session.authUserId).catch(() => null)
    : null;

  const customAvatarUrl =
    kit?.owner?.avatarStorageBucket && kit.owner.avatarStorageKey
      ? await createSignedObjectUrl({
          bucket: kit.owner.avatarStorageBucket,
          key: kit.owner.avatarStorageKey,
        }).catch(() => null)
      : null;

  const avatarUrl = customAvatarUrl ?? session?.authAvatarUrl ?? null;
  const fullName =
    kit?.owner?.fullName ?? session?.appUser?.fullName ?? "Creator";

  return (
    <CreatorSidebar
      className="sticky top-0 hidden h-screen md:flex"
      fullName={fullName}
      username={kit?.profile.username ?? null}
      avatarUrl={avatarUrl}
      isPublished={kit?.profile.isPublished ?? false}
      socialAccounts={
        kit?.socialAccounts.map((account) => ({
          platform: account.platform,
          handle: account.handle,
          followerCount: account.followerCount,
        })) ?? []
      }
    />
  );
}

export default function CreatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <Suspense fallback={<SidebarFallback />}>
        <CreatorSidebarWithData />
      </Suspense>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
