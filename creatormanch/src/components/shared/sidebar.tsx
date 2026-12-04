import Link from "next/link";

import { cn } from "@/lib/utils";

const creatorLinks = [
  { href: "/creator/dashboard", label: "Dashboard" },
  { href: "/creator/opportunities", label: "Opportunities" },
  { href: "/creator/media-kit", label: "Media Kit" },
];

const brandLinks = [
  { href: "/brand/campaigns", label: "Campaigns" },
];

type SidebarProps = {
  role?: "creator" | "brand";
  className?: string;
};

export function Sidebar({ role = "creator", className }: SidebarProps) {
  const links = role === "brand" ? brandLinks : creatorLinks;

  return (
    <aside
      className={cn(
        "flex w-56 shrink-0 flex-col gap-1 border-r border-border bg-white p-4",
        className,
      )}
    >
      <p className="mb-3 px-2 text-xs font-semibold tracking-wide text-muted-foreground uppercase">
        {role === "brand" ? "Brand" : "Creator"}
      </p>
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className="rounded-lg px-3 py-2 text-sm font-medium text-cm-indigo transition-colors hover:bg-muted"
        >
          {link.label}
        </Link>
      ))}
    </aside>
  );
}
