import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

const steps = [
  {
    id: 1,
    label: "Agreement Accepted",
    badge: null,
    state: "done" as const,
  },
  {
    id: 2,
    label: "50% Advance",
    sub: "₹22,500",
    badge: { text: "Released", tone: "success" as const },
    state: "current" as const,
  },
  {
    id: 3,
    label: "Draft Approved",
    badge: { text: "Pending", tone: "muted" as const },
    state: "upcoming" as const,
  },
  {
    id: 4,
    label: "Post Live",
    badge: { text: "Pending", tone: "muted" as const },
    state: "upcoming" as const,
  },
  {
    id: 5,
    label: "Final Payout",
    sub: "₹22,500",
    badge: { text: "Escrowed", tone: "muted" as const },
    state: "upcoming" as const,
  },
];

export function PaymentTimeline() {
  return (
    <section className="rounded-[10px] border border-[#E5E1DC] bg-white p-3 shadow-[0_1px_2px_rgba(29,29,75,0.04)]">
      <h2 className="mb-3 text-[13px] font-bold text-[#1D1D4B]">
        Payment Milestone Timeline
      </h2>

      <div className="overflow-x-auto pb-0.5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ol className="flex min-w-[390px] items-start justify-between">
          {steps.map((step, index) => {
            const complete = step.state === "done" || step.state === "current";
            const lineDone = index > 0 && steps[index - 1].state !== "upcoming";

            return (
              <li
                key={step.id}
                className="relative flex w-[20%] flex-col items-center px-0.5 text-center"
              >
                {index > 0 ? (
                  <span
                    className={cn(
                      "absolute top-[9px] right-1/2 left-[-50%] h-0.5",
                      lineDone ? "bg-[#0A7A52]" : "bg-[#E5E7EB]",
                    )}
                    aria-hidden
                  />
                ) : null}

                <span
                  className={cn(
                    "relative z-10 flex size-5 items-center justify-center rounded-full text-[9px] font-bold",
                    complete
                      ? "bg-[#0A7A52] text-white"
                      : "bg-[#E5E7EB] text-[#6B7280]",
                  )}
                >
                  {step.state === "done" ? (
                    <Check className="size-2.5" strokeWidth={3} />
                  ) : (
                    step.id
                  )}
                </span>

                <p className="mt-1 text-[8px] leading-tight font-semibold text-[#1D1D4B]">
                  {step.label}
                  {step.sub ? (
                    <>
                      <br />
                      <span className="font-mono font-medium text-[#4B5563]">
                        {step.sub}
                      </span>
                    </>
                  ) : null}
                </p>

                {step.badge ? (
                  <span
                    className={cn(
                      "mt-0.5 inline-flex rounded-full px-1 py-px text-[7px] font-semibold",
                      step.badge.tone === "success"
                        ? "bg-[#0A7A52] text-white"
                        : "bg-[#F3F4F6] text-[#6B7280]",
                    )}
                  >
                    {step.badge.text}
                  </span>
                ) : (
                  <span className="mt-0.5 h-3" />
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
