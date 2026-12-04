"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Home,
  MessageSquare,
  Send,
  Settings,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";

const links = [
  { href: "/brand/campaigns", label: "Dashboard", icon: Home },
  {
    href: "/brand/campaigns/bengaluru-fashion/match",
    label: "Campaigns",
    icon: Send,
  },
  { href: "/brand/creators", label: "Creators", icon: Users },
  { href: "/brand/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/brand/messages", label: "Messages", icon: MessageSquare },
  { href: "/brand/settings", label: "Settings", icon: Settings },
];

export function BrandSidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-[174px] shrink-0 flex-col border-r border-[#E5E7EB] bg-white px-2.5 py-3.5 md:flex">
      <Link href="/brand/campaigns" className="mb-5 flex items-center gap-1.5 px-1.5">
        <span className="flex size-7 items-center justify-center rounded-full bg-cm-marigold text-[12px] font-bold text-white">
          C
        </span>
        <span className="text-[13px] font-bold text-[#111827]">CreatorManch</span>
      </Link>

      <nav className="flex flex-col gap-0.5">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive =
            link.label === "Dashboard"
              ? pathname === "/brand/campaigns"
              : link.label === "Campaigns"
                ? pathname.includes("/match") ||
                  (pathname.includes("/campaigns/") &&
                    pathname !== "/brand/campaigns")
                : pathname.startsWith(link.href);

          return (
            <Link
              key={link.label}
              href={link.href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2 py-1.5 text-[12px] font-medium transition-colors",
                isActive
                  ? "bg-[#ECEEF3] text-[#111827]"
                  : "text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#111827]",
              )}
            >
              <Icon className="size-3.5 shrink-0" strokeWidth={1.75} />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
