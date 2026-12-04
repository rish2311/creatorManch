"use client";

import { cn } from "@/lib/utils";

type DealRoomTabsProps = {
  active: "brief" | "timeline";
  onChange: (tab: "brief" | "timeline") => void;
};

export function DealRoomTabs({ active, onChange }: DealRoomTabsProps) {
  return (
    <div className="border-b border-[#E5E1DC] bg-[#F7F3F0] px-3 sm:px-4">
      <div className="flex gap-5" role="tablist" aria-label="Deal room sections">
        {(
          [
            { id: "brief", label: "Shared Brief" },
            { id: "timeline", label: "Timeline & Checklists" },
          ] as const
        ).map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => onChange(tab.id)}
              className={cn(
                "relative -mb-px py-1.5 text-[12px] font-semibold transition-colors",
                isActive
                  ? "text-[#1D1D4B]"
                  : "text-[#6B7280] hover:text-[#1D1D4B]",
              )}
            >
              {tab.label}
              {isActive ? (
                <span className="absolute inset-x-0 bottom-0 h-[2.5px] bg-[#1D1D4B]" />
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
