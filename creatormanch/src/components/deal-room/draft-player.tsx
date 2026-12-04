"use client";

import Image from "next/image";
import { Maximize2, Play } from "lucide-react";
import { useState } from "react";

export function DraftPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <section className="rounded-[10px] border border-[#E5E1DC] bg-white p-3 shadow-[0_1px_2px_rgba(29,29,75,0.04)]">
      <h2 className="mb-2 text-[13px] font-bold text-[#1D1D4B]">
        Current Draft (v2)
      </h2>

      <div className="overflow-hidden rounded-lg bg-black">
        <div className="relative flex h-[170px] items-center justify-center sm:h-[178px]">
          <div className="relative h-full aspect-[9/16]">
            <Image
              src="/draft-lehenga.jpg"
              alt="Reel draft preview — festive lehenga"
              fill
              className="object-cover"
              sizes="140px"
              priority
            />
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="absolute inset-0 flex items-center justify-center"
              aria-label={playing ? "Pause draft" : "Play draft"}
            >
              <span className="flex size-9 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-[2px]">
                <Play className="ml-0.5 size-4 fill-current" />
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 border-t border-white/10 bg-[#111] px-2.5 py-1.5">
          <Play className="size-3 fill-white text-white" />
          <div className="relative h-1 flex-1 rounded-full bg-white/25">
            <div className="absolute inset-y-0 left-0 w-[28%] rounded-full bg-white" />
            <span className="absolute top-1/2 left-[28%] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
          </div>
          <span className="font-mono text-[9px] text-white/80">0:08</span>
          <span className="font-mono text-[9px] text-white/50">9:16</span>
          <Maximize2 className="size-3 text-white/80" />
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
        <button
          type="button"
          className="flex h-9 items-center justify-center rounded-lg bg-gradient-to-r from-[#028855] via-[#0A6B58] to-[#1A4F68] text-[12px] font-semibold text-white transition-opacity hover:opacity-95"
        >
          Approve Draft
        </button>
        <button
          type="button"
          className="flex h-9 items-center justify-center rounded-lg border border-[#E16321] bg-white text-[12px] font-semibold text-[#E16321] transition-colors hover:bg-[#FFF7F2]"
        >
          Request Revisions
        </button>
      </div>
    </section>
  );
}
