"use client";

import { AlertTriangle, ChevronUp } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/utils";

export function VersionHistory() {
  const [open, setOpen] = useState(true);

  return (
    <section className="grid gap-2.5 rounded-[10px] border border-[#E5E1DC] bg-white p-3 shadow-[0_1px_2px_rgba(29,29,75,0.04)] sm:grid-cols-2">
      <div>
        <h3 className="mb-2 text-[12px] font-bold text-[#1D1D4B]">
          Version History
        </h3>
        <ol className="relative ml-1.5 space-y-3 border-l border-[#E5E7EB] pl-3.5">
          <li className="relative">
            <span className="absolute top-1 -left-[19px] size-2 rounded-full border-2 border-white bg-[#0A7A52]" />
            <p className="text-[11px] font-semibold text-[#1D1D4B]">
              v2 (Latest)
              <span className="font-medium text-[#6B7280]">
                {" "}
                — Uploaded 2 hours ago
              </span>
            </p>
          </li>
          <li className="relative">
            <span className="absolute top-1 -left-[19px] size-2 rounded-full border-2 border-white bg-[#D1D5DB]" />
            <p className="text-[11px] font-medium text-[#6B7280]">
              v1 — 24 Jan (Draft)
            </p>
          </li>
        </ol>
      </div>

      <div>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="mb-1.5 flex w-full items-center justify-between text-left"
        >
          <h3 className="text-[12px] font-bold text-[#1D1D4B]">
            Revision Note (v1)
          </h3>
          <ChevronUp
            className={cn(
              "size-3.5 text-[#9CA3AF] transition-transform",
              !open && "rotate-180",
            )}
          />
        </button>
        {open ? (
          <div className="flex gap-1.5 rounded-md border border-[#F5D0A9] bg-[#FFF4E5] px-2.5 py-2">
            <AlertTriangle className="mt-0.5 size-3 shrink-0 text-[#D97706]" />
            <p className="text-[11px] leading-snug text-[#92400E]">
              Re-vamped intro: added up-close jewelry shots and adjusted
              background music pacing for festive energy.
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
