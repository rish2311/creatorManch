import { Suspense } from "react";

import { CreatorSidebar } from "@/components/shared/creator-sidebar";

function SidebarFallback() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[210px] shrink-0 border-r border-[#E8E7EF] bg-white md:block" />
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
        <CreatorSidebar className="sticky top-0 hidden h-screen md:flex" />
      </Suspense>
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
