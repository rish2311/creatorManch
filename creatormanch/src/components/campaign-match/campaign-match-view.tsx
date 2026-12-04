"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Filter, Search } from "lucide-react";

import { BudgetProgress } from "@/components/campaign-match/budget-progress";
import {
  matchedCreators as seed,
  type MatchedCreator,
} from "@/components/campaign-match/data";
import { MatchedCreatorRow } from "@/components/campaign-match/matched-creator-row";
import { MediaKitPreview } from "@/components/campaign-match/media-kit-preview";

export function CampaignMatchView() {
  const [creators, setCreators] = useState<MatchedCreator[]>(seed);
  const [activeId, setActiveId] = useState("anjali");
  const [previewOpen, setPreviewOpen] = useState(true);
  const [query, setQuery] = useState("");

  const active = useMemo(
    () => creators.find((c) => c.id === activeId) ?? creators[0],
    [creators, activeId],
  );

  const allocated = creators
    .filter((c) => c.selected)
    .reduce((sum, c) => sum + c.priceInr, 0);
  const selectedCount = creators.filter((c) => c.selected).length;

  const filtered = creators.filter(
    (c) =>
      !query ||
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.handle.toLowerCase().includes(query.toLowerCase()),
  );

  function patch(id: string, next: Partial<MatchedCreator>) {
    setCreators((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...next } : c)),
    );
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row lg:overflow-hidden">
      <div className="min-w-0 flex-1 space-y-3 overflow-y-auto px-3 py-3 sm:px-3.5">
        <BudgetProgress
          allocated={Math.max(allocated, 18500)}
          total={25000}
          creatorsSelected={Math.max(selectedCount, 4)}
          creatorsNeeded={5}
        />

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-baseline gap-2">
            <h2 className="text-[14px] font-bold text-[#111827]">
              Matched Creators
            </h2>
            <span className="text-[11px] text-[#9CA3AF]">18-24 in results</span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-white px-2.5 text-[11px] font-medium text-[#374151]"
            >
              <Filter className="size-3.5" />
              Filters
              <ChevronDown className="size-3 text-[#9CA3AF]" />
            </button>
            <label className="relative block">
              <Search className="pointer-events-none absolute top-1/2 left-2 size-3.5 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search"
                className="h-8 w-36 rounded-lg border border-[#E5E7EB] bg-white pr-2.5 pl-7 text-[11px] text-[#111827] outline-none placeholder:text-[#9CA3AF] focus:border-[#1CA47C] sm:w-40"
              />
            </label>
          </div>
        </div>

        <div className="space-y-2">
          {filtered.map((creator) => (
            <MatchedCreatorRow
              key={creator.id}
              creator={creator}
              active={creator.id === activeId}
              onSelect={() => {
                setActiveId(creator.id);
                setPreviewOpen(true);
              }}
              onToggleShortlist={(value) =>
                patch(creator.id, { shortlisted: value })
              }
              onToggleChecked={(value) => patch(creator.id, { selected: value })}
            />
          ))}
        </div>
      </div>

      {previewOpen && active ? (
        <div className="min-h-0 border-t border-[#E5E7EB] lg:border-t-0">
          <MediaKitPreview
            creator={active}
            onClose={() => setPreviewOpen(false)}
          />
        </div>
      ) : null}
    </div>
  );
}
