"use client";

import Image from "next/image";
import {
  Clapperboard,
  ExternalLink,
  MoreHorizontal,
  Pause,
  Play,
} from "lucide-react";

export function ReelDraftCard() {
  return (
    <section className="flex h-full flex-col rounded-lg border border-[#E5E7EB] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="mb-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Clapperboard className="size-3.5 text-[#374151]" />
          <h2 className="text-[13px] font-bold text-[#111827]">Reel Draft</h2>
        </div>
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            className="flex size-6 items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F3F4F6]"
            aria-label="Open external"
          >
            <ExternalLink className="size-3.5" />
          </button>
          <button
            type="button"
            className="flex size-6 items-center justify-center rounded-md text-[#6B7280] hover:bg-[#F3F4F6]"
            aria-label="More"
          >
            <MoreHorizontal className="size-3.5" />
          </button>
        </div>
      </div>

      <div
        className="relative min-h-0 flex-1 overflow-hidden rounded-lg bg-[#F9FAFB]"
        style={{
          backgroundImage:
            "linear-gradient(#E5E7EB 1px, transparent 1px), linear-gradient(90deg, #E5E7EB 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      >
        <div className="relative mx-auto aspect-[9/16] max-h-[256px] w-full max-w-[154px]">
          <Image
            src="/reel-draft.jpg"
            alt="Reel draft preview"
            fill
            className="rounded-md object-cover"
            sizes="168px"
            priority
          />

          <div className="absolute top-1.5 left-1.5 rounded bg-black/35 px-1 py-0.5 text-[9px] font-semibold text-white">
            Reels
          </div>
          <div className="absolute top-1.5 right-1.5 rounded bg-black/45 px-1 py-0.5 font-mono text-[9px] text-white">
            9:16
          </div>

          <div className="absolute inset-0 flex items-center justify-center">
            <span className="flex size-9 items-center justify-center rounded-full bg-white/90 text-[#111827] shadow-sm">
              <Play className="ml-0.5 size-4 fill-current" />
            </span>
          </div>

          <div className="absolute right-1.5 bottom-12 left-1.5 rounded-md border border-[#E5E7EB] bg-white p-1.5 shadow-md sm:left-auto sm:w-[150px]">
            <div className="mb-0.5 flex items-center gap-1">
              <div className="relative size-4 overflow-hidden rounded-full">
                <Image
                  src="/avatar-ananya.jpg"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="16px"
                />
              </div>
              <span className="font-mono text-[9px] font-semibold text-cm-marigold">
                0:08
              </span>
              <MoreHorizontal className="ml-auto size-2.5 text-[#9CA3AF]" />
            </div>
            <p className="text-[10px] leading-snug text-[#374151]">
              Need a clearer product close-up here, then look at the checklist.
            </p>
            <span
              className="absolute -bottom-1.5 left-4 size-0 border-x-[5px] border-t-[6px] border-x-transparent border-t-white drop-shadow-sm"
              aria-hidden
            />
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-[#E5E7EB] bg-white px-2.5 py-1.5">
          <Pause className="size-3 text-[#111827]" />
          <span className="font-mono text-[9px] text-[#6B7280]">0:08</span>
          <div className="relative h-1 flex-1 rounded-full bg-[#E5E7EB]">
            <div className="absolute inset-y-0 left-0 w-[45%] rounded-full bg-[#111827]" />
            <span className="absolute top-1/2 left-[45%] size-0 h-0 w-0 -translate-x-1/2 -translate-y-[70%] border-x-[4px] border-t-[6px] border-x-transparent border-t-cm-marigold" />
            <span className="absolute top-1/2 left-[62%] size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#15803D]" />
          </div>
          <span className="font-mono text-[9px] text-[#6B7280]">0:07</span>
        </div>
      </div>

      <div className="mt-2 flex flex-col gap-1.5 sm:flex-row sm:justify-end">
        <button
          type="button"
          className="inline-flex h-8 items-center justify-center rounded-md bg-cm-marigold px-3 text-[12px] font-semibold text-white hover:bg-[#e05d2c]"
        >
          Request Changes
        </button>
        <button
          type="button"
          className="inline-flex h-8 items-center justify-center rounded-md bg-[#1E5631] px-3 text-[12px] font-semibold text-white hover:bg-[#174526]"
        >
          Approve &amp; Release Payout
        </button>
      </div>
    </section>
  );
}
