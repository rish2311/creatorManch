"use client";

import { Check, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  {
    id: 1,
    label: "1. Brief & Concepts",
    done: true,
    status: null,
  },
  {
    id: 2,
    label: "2. Reel Draft v1 (In Review)",
    done: false,
    status: "Status",
  },
  {
    id: 3,
    label: "3. Final Post Live",
    done: false,
    status: null,
  },
];

export function DeliverablesChecklist() {
  return (
    <section className="rounded-[10px] border border-[#E5E1DC] bg-white p-3 shadow-[0_1px_2px_rgba(29,29,75,0.04)]">
      <div className="mb-2">
        <h2 className="text-[13px] font-bold text-[#1D1D4B]">
          Deliverables &amp; Milestones
        </h2>
        <p className="mt-0.5 text-[10px] text-[#9CA3AF]">Interactive checklist</p>
      </div>

      <ul className="space-y-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            className={cn(
              "flex items-center gap-2 rounded-md px-2 py-1.5",
              item.done && "bg-[#E8F5EE]",
            )}
          >
            <span
              className={cn(
                "flex size-3.5 shrink-0 items-center justify-center rounded-[3px] border",
                item.done
                  ? "border-[#0A7A52] bg-[#0A7A52] text-white"
                  : "border-[#D1D5DB] bg-white",
              )}
              aria-hidden
            >
              {item.done ? <Check className="size-2.5" strokeWidth={3} /> : null}
            </span>
            <span
              className={cn(
                "flex-1 text-[11px] font-medium",
                item.done ? "text-[#0A7A52]" : "text-[#374151]",
              )}
            >
              {item.label}
            </span>
            {item.status ? (
              <button
                type="button"
                className="inline-flex h-5 items-center gap-0.5 rounded-full bg-[#E8F5EE] px-1.5 text-[9px] font-semibold text-[#0A7A52]"
              >
                {item.status}
                <ChevronDown className="size-2.5" />
              </button>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
