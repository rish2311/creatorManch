import { CreatorSidebar } from "@/components/shared/creator-sidebar";

export default function CreatorLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <CreatorSidebar className="sticky top-0 hidden h-screen md:flex" />
      <main className="min-w-0 flex-1">{children}</main>
    </div>
  );
}
