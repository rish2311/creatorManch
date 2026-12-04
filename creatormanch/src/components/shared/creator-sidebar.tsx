"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, Home, Megaphone, Settings } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { scaffoldsEnabled } from "@/lib/features";
import { cn } from "@/lib/utils";

const baseMenuLinks = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/media-kit", label: "Media Kit", icon: FileText },
  { href: "/opportunities", label: "Opportunities", icon: Megaphone },
  { href: "/settings", label: "Settings", icon: Settings },
];

const scaffoldMenuLinks = [
  {
    href: "/deals/bunaai-festive",
    label: "Collaboration Manager",
    icon: FileText,
  },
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

export type CreatorSidebarSocialAccount = {
  platform: "instagram" | "youtube";
  handle: string | null;
  followerCount: number | null;
};

type CreatorSidebarProps = {
  className?: string;
  fullName?: string;
  username?: string | null;
  avatarUrl?: string | null;
  isPublished?: boolean;
  socialAccounts?: CreatorSidebarSocialAccount[];
};

function formatCompactCount(count: number): string {
  if (count >= 1_000_000) {
    const val = count / 1_000_000;
    return `${Number.isInteger(val) ? val : val.toFixed(1)}M`;
  }
  if (count >= 1_000) {
    const val = count / 1_000;
    return `${val >= 100 || Number.isInteger(val) ? Math.round(val) : val.toFixed(1)}K`;
  }
  return String(count);
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "C";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function CreatorSidebar({
  className,
  fullName = "Creator",
  username = null,
  avatarUrl = null,
  isPublished = false,
  socialAccounts = [],
}: CreatorSidebarProps) {
  const pathname = usePathname();
  const menuLinks = scaffoldsEnabled()
    ? [...baseMenuLinks, ...scaffoldMenuLinks]
    : baseMenuLinks;

  const displayName = fullName.trim() || "Creator";
  const initials = getInitials(displayName);
  const instagram = socialAccounts.find((a) => a.platform === "instagram");
  const youtube = socialAccounts.find((a) => a.platform === "youtube");

  return (
    <aside
      className={cn(
        "flex w-[210px] shrink-0 flex-col border-r border-[#E8E7EF] bg-white px-3 py-4",
        className,
      )}
    >
      <Link href="/dashboard" className="mb-4 flex items-center gap-2 px-1">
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
        <Avatar className="size-[56px] ring-2 ring-[#ECEAF7]">
          {avatarUrl ? (
            <AvatarImage src={avatarUrl} alt={displayName} />
          ) : null}
          <AvatarFallback className="bg-[#EEF0FF] text-base font-bold text-[#2D3394]">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 max-w-full">
          <p className="truncate text-[13px] font-semibold text-cm-indigo">
            {displayName}
          </p>
          {username ? (
            isPublished ? (
              <Link
                href={`/${username}`}
                className="block truncate text-[11px] text-[#6B7280] hover:text-[#2D3394] hover:underline"
              >
                @{username}
              </Link>
            ) : (
              <p className="truncate text-[11px] text-[#6B7280]">@{username}</p>
            )
          ) : null}
          {instagram || youtube ? (
            <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#6B7280]">
              {instagram ? (
                <span className="inline-flex items-center gap-1">
                  <InstagramIcon className="size-3 text-[#E1306C]" />
                  <span className="font-medium text-cm-indigo">
                    {instagram.followerCount != null
                      ? formatCompactCount(instagram.followerCount)
                      : instagram.handle || "Linked"}
                  </span>
                </span>
              ) : null}
              {instagram && youtube ? (
                <span className="h-3 w-px bg-[#E5E7EB]" aria-hidden />
              ) : null}
              {youtube ? (
                <span className="inline-flex items-center gap-1">
                  <YouTubeIcon className="size-3 text-[#FF0000]" />
                  <span className="font-medium text-cm-indigo">
                    {youtube.followerCount != null
                      ? formatCompactCount(youtube.followerCount)
                      : youtube.handle || "Linked"}
                  </span>
                </span>
              ) : null}
            </div>
          ) : (
            <Link
              href="/media-kit"
              className="mt-1.5 block text-[11px] text-[#9CA3AF] hover:text-[#2D3394]"
            >
              No socials linked
            </Link>
          )}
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
            (link.href !== "/dashboard" && pathname.startsWith(link.href));
          const isHome =
            link.href === "/dashboard" &&
            (pathname === "/dashboard" || pathname === "/");

          const isActive = link.href === "/dashboard" ? isHome : active;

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
