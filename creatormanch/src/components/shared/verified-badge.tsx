import { BadgeCheck } from "lucide-react";

import { cn } from "@/lib/utils";

type VerifiedBadgeProps = {
  label?: string;
  className?: string;
};

export function VerifiedBadge({
  label = "Verified",
  className,
}: VerifiedBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-cm-emerald/10 px-2 py-0.5 text-xs font-semibold text-cm-emerald",
        className,
      )}
    >
      <BadgeCheck className="size-3.5" />
      {label}
    </span>
  );
}
