import { Suspense } from "react";

import { BrandSidebar } from "@/components/shared/brand-sidebar";

function SidebarFallback() {
  return (
    <aside className="sticky top-0 hidden h-screen w-[174px] shrink-0 border-r border-[#E5E7EB] bg-white md:block" />
  );
}

export default function BrandLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen bg-[#F0F0F5]">
      <Suspense fallback={<SidebarFallback />}>
        <BrandSidebar />
      </Suspense>
      <main className="flex min-h-screen min-w-0 flex-1 flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}
