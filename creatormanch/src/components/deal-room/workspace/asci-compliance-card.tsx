"use client";

import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const items = [
  { id: 1, label: "Include #Ad/Partnership", done: true },
  { id: 2, label: "Show brand tag within 3 seconds", done: true },
  { id: 3, label: "No exaggerated claims", done: false },
  { id: 4, label: "Disclose material connection", done: false },
  { id: 5, label: "No competitor brand tags", done: false },
  { id: 6, label: "No leading comments", done: false },
];

export function AsciComplianceCard() {
  return (
    <section className="rounded-lg border border-[#E5E7EB] bg-white p-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <h2 className="mb-1.5 text-[13px] font-bold text-[#111827]">
        ASCI #Ad Compliance
      </h2>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-2">
            <span
              className={cn(
                "flex size-3.5 shrink-0 items-center justify-center rounded-[3px] border",
                item.done
                  ? "border-[#15803D] bg-[#15803D] text-white"
                  : "border-[#D1D5DB] bg-white",
              )}
              aria-hidden
            >
              {item.done ? <Check className="size-2" strokeWidth={3} /> : null}
            </span>
            <span
              className={cn(
                "text-[11px] leading-tight",
                item.done ? "font-medium text-[#111827]" : "text-[#9CA3AF]",
              )}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
