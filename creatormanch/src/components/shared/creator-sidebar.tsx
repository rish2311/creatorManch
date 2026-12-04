"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BarChart3,
  Home,
  IndianRupee,
  Megaphone,
  MessageSquare,
  Settings,
  Users,
} from "lucide-react";

import { cn } from "@/lib/utils";

const menuLinks = [
  { href: "/creator/dashboard", label: "Home", icon: Home },
  { href: "/creator/opportunities", label: "Opportunities", icon: Megaphone },
  {
    href: "/deal-room/bunaai-festive",
    label: "Collaboration Manager",
    icon: Users,
  },
  { href: "/creator/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/creator/earnings", label: "Earnings", icon: IndianRupee },
  { href: "/creator/messages", label: "Messages", icon: MessageSquare },
  { href: "/creator/settings", label: "Settings", icon: Settings },
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3"
        y="3"
        width="18"
        height="18"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
      <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.6 12 4.6 12 4.6s-7.5 0-9.4.5A3 3 0 0 0 .5 7.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-4.8ZM9.75 15.5v-7l6.2 3.5-6.2 3.5Z" />
    </svg>
  );
}

type CreatorSidebarProps = {
  className?: string;
};

export function CreatorSidebar({ className }: CreatorSidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex w-[210px] shrink-0 flex-col border-r border-[#E8E7EF] bg-white px-3 py-4",
        className,
      )}
    >
      <Link href="/creator/dashboard" className="mb-4 flex items-center gap-2 px-1">
        <Image
          src="/logo.svg"
          alt="CreatorManch"
          width={28}
          height={28}
          className="size-7 rounded-lg"
          priority
        />
        <span className="text-[14px] font-bold tracking-tight text-cm-indigo">
          CreatorManch
        </span>
      </Link>

      <div className="mb-4 flex flex-col items-start gap-2 px-1">
        <div className="relative size-[56px] overflow-hidden rounded-full ring-2 ring-[#ECEAF7]">
          <Image
            src="/avatar-ananya.jpg"
            alt="Ananya Sharma"
            fill
            className="object-cover"
            sizes="56px"
            priority
          />
        </div>
        <div>
          <p className="text-[13px] font-semibold text-cm-indigo">Ananya Sharma</p>
          <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#6B7280]">
            <span className="inline-flex items-center gap-1">
              <InstagramIcon className="size-3 text-[#E1306C]" />
              <span className="font-medium text-cm-indigo">128K</span>
            </span>
            <span className="h-3 w-px bg-[#E5E7EB]" aria-hidden />
            <span className="inline-flex items-center gap-1">
              <YouTubeIcon className="size-3 text-[#FF0000]" />
              <span className="font-medium text-cm-indigo">46K</span>
            </span>
          </div>
        </div>
      </div>

      <p className="mb-1.5 px-2.5 text-[10px] font-semibold tracking-[0.08em] text-[#9CA3AF] uppercase">
        Menu Links
      </p>
      <nav className="flex flex-col gap-0.5">
        {menuLinks.map((link) => {
          const Icon = link.icon;
          const active =
            pathname === link.href ||
            (link.href !== "/creator/dashboard" &&
              pathname.startsWith(link.href));
          const isHome =
            link.href === "/creator/dashboard" &&
            (pathname === "/creator/dashboard" || pathname === "/creator");

          const isActive = link.href === "/creator/dashboard" ? isHome : active;

          return (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "flex items-center gap-2 rounded-lg px-2.5 py-2 text-[12px] font-medium transition-colors",
                isActive
                  ? "bg-[#EEF0FF] text-[#2D3394]"
                  : "text-[#4B5563] hover:bg-[#F5F4FA] hover:text-cm-indigo",
              )}
            >
              <Icon
                className={cn(
                  "size-4 shrink-0",
                  isActive ? "text-[#2D3394]" : "text-[#6B7280]",
                )}
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              {link.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
