import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const stages = [
  {
    id: 1,
    label: "Escrow Funded",
    sub: "₹25,000 Locked",
    state: "done" as const,
  },
  {
    id: 2,
    label: "Product Shipped",
    state: "done" as const,
  },
  {
    id: 3,
    label: "Draft Submitted",
    state: "current" as const,
  },
  {
    id: 4,
    label: "Live & Paid",
    state: "upcoming" as const,
  },
];

export function DealStageStepper() {
  return (
    <section className="overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <ol className="flex flex-col sm:flex-row sm:items-stretch">
        {stages.map((stage, index) => {
          const done = stage.state === "done";
          const current = stage.state === "current";
          const lineGreen = index > 0 && stages[index - 1].state === "done";

          return (
            <li
              key={stage.id}
              className={cn(
                "relative flex flex-1 items-center sm:flex-col sm:items-stretch",
                index > 0 && "sm:border-l sm:border-[#F3F4F6]",
              )}
            >
              {index > 0 ? (
                <div
                  className={cn(
                    "absolute top-[18px] right-1/2 left-0 hidden h-0.5 sm:block",
                    lineGreen ? "bg-[#15803D]" : "bg-[#E5E7EB]",
                  )}
                  aria-hidden
                />
              ) : null}
              {index < stages.length - 1 ? (
                <div
                  className={cn(
                    "absolute top-[18px] right-0 left-1/2 hidden h-0.5 sm:block",
                    done ? "bg-[#15803D]" : "bg-[#E5E7EB]",
                  )}
                  aria-hidden
                />
              ) : null}

              <div
                className={cn(
                  "relative z-10 flex w-full items-center gap-2 px-3 py-2.5",
                  current && "bg-[#FFF4ED]",
                )}
              >
                <span
                  className={cn(
                    "relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                    done && "bg-[#15803D] text-white",
                    current && "bg-cm-marigold text-white",
                    stage.state === "upcoming" && "bg-[#D1D5DB] text-white",
                  )}
                >
                  {done ? (
                    <Check className="size-3" strokeWidth={3} />
                  ) : (
                    stage.id
                  )}
                </span>
                <div className="min-w-0">
                  <p
                    className={cn(
                      "truncate text-[12px] font-semibold leading-tight",
                      stage.state === "upcoming"
                        ? "text-[#9CA3AF]"
                        : "text-[#111827]",
                    )}
                  >
                    {stage.label}
                  </p>
                  {"sub" in stage && stage.sub ? (
                    <p className="mt-0.5 text-[10px] leading-tight text-[#6B7280]">
                      {stage.sub}
                    </p>
                  ) : null}
                </div>
              </div>
              {current ? (
                <span className="absolute inset-x-0 bottom-0 hidden h-[3px] bg-cm-marigold sm:block" />
              ) : null}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
