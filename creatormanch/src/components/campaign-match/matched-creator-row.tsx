"use client";

import Image from "next/image";
import { Bookmark, Play } from "lucide-react";

import type { MatchedCreator } from "@/components/campaign-match/data";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

type MatchedCreatorRowProps = {
  creator: MatchedCreator;
  active: boolean;
  onSelect: () => void;
  onToggleShortlist: (value: boolean) => void;
  onToggleChecked: (value: boolean) => void;
};

export function MatchedCreatorRow({
  creator,
  active,
  onSelect,
  onToggleShortlist,
  onToggleChecked,
}: MatchedCreatorRowProps) {
  const coralToggle = creator.id === "riya";

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onSelect}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={cn(
        "cursor-pointer rounded-xl border bg-white px-2.5 py-2 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors",
        active
          ? "border-[#0AAA7E]/60 bg-[#E6F9F7]"
          : "border-[#E5E7EB] hover:border-[#D1D5DB]",
      )}
    >
      <div className="flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-2.5">
        <div className="flex min-w-0 items-center gap-2 lg:w-[148px] lg:shrink-0">
          <Checkbox
            checked={creator.selected}
            onCheckedChange={(v) => onToggleChecked(v === true)}
            onClick={(e) => e.stopPropagation()}
            className="size-3.5 rounded-[3px] data-checked:border-[#111827] data-checked:bg-[#111827]"
          />
          <div className="relative size-8 shrink-0 overflow-hidden rounded-full">
            <Image
              src={creator.avatar}
              alt={creator.name}
              fill
              className="object-cover"
              sizes="32px"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[12px] font-bold text-[#111827]">
              {creator.name}
            </p>
            <p className="truncate text-[10px] text-[#6B7280]">{creator.handle}</p>
          </div>
        </div>

        <div className="flex gap-1.5 lg:shrink-0">
          {creator.reels.map((reel) => (
            <div
              key={reel.label}
              className="relative h-[56px] w-[38px] overflow-hidden rounded-md bg-[#111827]"
            >
              <Image
                src={reel.thumb}
                alt={reel.label}
                fill
                className="object-cover opacity-90"
                sizes="38px"
              />
              <span className="absolute top-0.5 left-0.5 rounded bg-black/55 px-0.5 text-[7px] font-semibold text-white">
                {reel.label}
              </span>
              <Play className="absolute top-1/2 left-1/2 size-2.5 -translate-x-1/2 -translate-y-1/2 fill-white text-white" />
              <span className="absolute bottom-0.5 left-0.5 flex items-center gap-0.5 text-[7px] font-medium text-white">
                <Play className="size-1.5 fill-current" />
                {reel.views}
              </span>
            </div>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[12px] font-bold text-[#111827]">
            Fixed ₹{creator.priceInr.toLocaleString("en-IN")}
          </p>
          <div className="mt-1 flex flex-wrap gap-1">
            {creator.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex rounded-full bg-[#D1FAE5] px-1.5 py-0.5 text-[9px] font-semibold text-[#047857]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div
          className="flex items-center gap-1.5 lg:shrink-0"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="text-[11px] font-medium text-[#6B7280]">Shortlist</span>
          <Switch
            checked={creator.shortlisted}
            onCheckedChange={onToggleShortlist}
            className={cn(
              "data-unchecked:bg-[#D1D5DB]",
              coralToggle
                ? "data-checked:bg-cm-marigold"
                : "data-checked:bg-[#0AAA7E]",
            )}
          />
          <button
            type="button"
            className="flex size-7 items-center justify-center rounded-md text-[#9CA3AF] hover:bg-white/80 hover:text-[#111827]"
            aria-label="Bookmark"
          >
            <Bookmark className="size-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
