"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, LayoutGrid, Users } from "lucide-react";

import { cn } from "@/lib/utils";

const links = [
  { href: "/creator/dashboard", icon: LayoutGrid, label: "Dashboard" },
  { href: "/deal-room/festive-launch", icon: FileText, label: "Deal brief" },
  {
    href: "/deal-room/festive-launch/workspace",
    icon: Users,
    label: "Workspace",
  },
];

export function IconRail() {
  const pathname = usePathname();

  return (
    <aside className="flex w-12 shrink-0 flex-col items-center border-r border-[#E5E7EB] bg-white py-3">
      <Link
        href="/creator/dashboard"
        className="mb-4 flex size-8 items-center justify-center rounded-full bg-cm-marigold text-[12px] font-bold text-white"
        aria-label="CreatorManch home"
      >
        C
      </Link>
      <nav className="flex flex-1 flex-col items-center gap-1.5">
        {links.map((link) => {
          const Icon = link.icon;
          const active = link.href.endsWith("/workspace")
            ? pathname.endsWith("/workspace")
            : pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-label={link.label}
              className={cn(
                "flex size-8 items-center justify-center rounded-lg transition-colors",
                active
                  ? "bg-[#F3F4F6] text-[#111827]"
                  : "text-[#9CA3AF] hover:bg-[#F9FAFB] hover:text-[#111827]",
              )}
            >
              <Icon className="size-[16px]" strokeWidth={1.75} />
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
