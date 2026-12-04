"use client";

import Image from "next/image";
import Link from "next/link";
import { Play, X } from "lucide-react";

import type { MatchedCreator } from "@/components/campaign-match/data";

type MediaKitPreviewProps = {
  creator: MatchedCreator;
  onClose: () => void;
};

export function MediaKitPreview({ creator, onClose }: MediaKitPreviewProps) {
  const remaining = 100 - creator.femalePct;
  const genderCirc = 2 * Math.PI * 22;

  return (
    <aside className="flex h-full max-h-screen w-full flex-col border-l border-[#E5E7EB] bg-white lg:sticky lg:top-0 lg:h-screen lg:w-[200px] lg:shrink-0">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] px-3 py-2">
        <h2 className="text-[13px] font-bold text-[#111827]">Preview Media Kit</h2>
        <button
          type="button"
          onClick={onClose}
          className="flex size-6 items-center justify-center rounded-md bg-[#F3F4F6] text-[#6B7280] hover:bg-[#E5E7EB]"
          aria-label="Close preview"
        >
          <X className="size-3.5" />
        </button>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
        <div className="flex items-center gap-2.5">
          <div className="relative size-11 shrink-0 overflow-hidden rounded-full">
            <Image
              src={creator.avatar}
              alt={creator.name}
              fill
              className="object-cover"
              sizes="44px"
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[13px] font-bold text-[#111827]">
              {creator.name}
            </p>
            <Link
              href={`/${creator.handle.replace("@", "")}`}
              className="text-[10px] text-[#6B7280] hover:text-cm-royal hover:underline"
            >
              influencer profile
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-[11px]">
          <p>
            <span className="font-bold text-[#111827]">{creator.followers}</span>{" "}
            <span className="text-[#6B7280]">Followers</span>
          </p>
          <span className="h-3 w-px bg-[#E5E7EB]" />
          <p>
            <span className="font-bold text-[#111827]">{creator.er}</span>{" "}
            <span className="text-[#6B7280]">ER</span>
          </p>
        </div>
        <p className="text-[11px] text-[#6B7280]">{creator.niches}</p>

        <div className="flex gap-1.5">
          {[
            ...creator.reels,
            { label: "Reel 2", views: "21K", thumb: creator.reels[0].thumb },
          ].map((reel, i) => (
            <div
              key={`${reel.label}-${i}`}
              className="relative h-[72px] flex-1 overflow-hidden rounded-md bg-[#111827]"
            >
              <Image
                src={reel.thumb}
                alt={reel.label}
                fill
                className="object-cover opacity-90"
                sizes="64px"
              />
              <span className="absolute top-0.5 left-0.5 rounded bg-black/55 px-0.5 text-[7px] font-semibold text-white">
                {reel.label}
              </span>
              <Play className="absolute top-1/2 left-1/2 size-3 -translate-x-1/2 -translate-y-1/2 fill-white text-white" />
              <span className="absolute bottom-0.5 left-0.5 flex items-center gap-0.5 text-[7px] font-medium text-white">
                <Play className="size-1.5 fill-current" />
                {reel.views}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E5E7EB] pt-3">
          <h3 className="mb-1.5 text-[11px] font-semibold text-[#6B7280]">
            Demographic Graphs
          </h3>
          <div className="grid grid-cols-2 gap-1.5">
            <div className="rounded-lg border border-[#E5E7EB] p-1.5">
              <div className="mx-auto mb-0.5 flex size-[56px] items-center justify-center">
                <svg width="56" height="56" viewBox="0 0 56 56" aria-hidden>
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="6"
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r="22"
                    fill="none"
                    stroke="#0AAA7E"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={`${(creator.femalePct / 100) * genderCirc} ${genderCirc}`}
                    transform="rotate(-90 28 28)"
                  />
                </svg>
              </div>
              <p className="text-center text-[9px] text-[#6B7280]">
                Gender:{" "}
                <span className="font-semibold text-[#111827]">
                  {creator.femalePct}% Female
                </span>
              </p>
              <p className="sr-only">{remaining}% other</p>
            </div>

            <div className="rounded-lg border border-[#E5E7EB] p-1.5">
              <div className="mb-1 flex h-[42px] items-end justify-between gap-0.5 px-0.5">
                {creator.ageBuckets.map((bucket) => {
                  const max = Math.max(...creator.ageBuckets.map((b) => b.pct));
                  return (
                    <div
                      key={bucket.label}
                      className="w-full rounded-sm"
                      style={{
                        height: `${Math.max(8, (bucket.pct / max) * 42)}px`,
                        backgroundColor:
                          bucket.pct === max ? "#0AAA7E" : "#E5E7EB",
                      }}
                    />
                  );
                })}
              </div>
              <p className="text-center text-[9px] text-[#6B7280]">
                Age:{" "}
                <span className="font-semibold text-[#111827]">18-24 (45%)</span>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] pt-3">
          <h3 className="mb-1.5 text-[11px] font-semibold text-[#6B7280]">
            Past Collaborations
          </h3>
          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {creator.pastBrands.map((brand) => (
              <div
                key={brand}
                className="flex size-9 shrink-0 items-center justify-center rounded-md border border-[#E5E7EB] bg-white text-[6px] font-bold tracking-wide text-[#374151] grayscale"
              >
                {brand}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="space-y-1.5 border-t border-[#E5E7EB] p-3">
        <button
          type="button"
          className="flex h-9 w-full items-center justify-center rounded-lg bg-[#0AAA7E] text-[12px] font-semibold text-white hover:bg-[#09906c]"
        >
          Approve &amp; Invite
        </button>
        <button
          type="button"
          className="flex h-9 w-full items-center justify-center rounded-lg border border-[#111827] bg-white text-[12px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
        >
          Message
        </button>
      </div>
    </aside>
  );
}
