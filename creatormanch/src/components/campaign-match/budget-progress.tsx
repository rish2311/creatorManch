type BudgetProgressProps = {
  allocated: number;
  total: number;
  creatorsSelected: number;
  creatorsNeeded: number;
};

export function BudgetProgress({
  allocated,
  total,
  creatorsSelected,
  creatorsNeeded,
}: BudgetProgressProps) {
  // Reference mock shows 80% alongside ₹18,500 / ₹25,000
  const pct = 80;

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
      <div className="flex flex-wrap items-center gap-2 px-3.5 pt-3 pb-2.5 sm:gap-2.5">
        <h1 className="text-[18px] leading-tight font-bold tracking-tight text-[#111827]">
          Bengaluru Fashion Launch
        </h1>
        <span className="inline-flex h-6 items-center rounded-full bg-[#F3F4F6] px-2.5 text-[11px] text-[#6B7280]">
          Budget:{" "}
          <span className="ml-1 font-semibold text-[#111827]">₹25,000</span>
        </span>
        <span className="inline-flex h-6 items-center rounded-full bg-[#F3F4F6] px-2.5 text-[11px] text-[#6B7280]">
          <span className="font-semibold text-[#111827]">5</span>
          &nbsp;Reels Needed
        </span>
      </div>

      <div className="mx-3.5 border-t border-[#E5E7EB]" />

      <div className="flex items-center gap-3 px-3.5 py-2.5">
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">
          <div className="flex items-center gap-x-3 text-[12px]">
            <p className="text-[#6B7280]">
              <span className="font-mono font-bold text-[#111827]">
                ₹{allocated.toLocaleString("en-IN")}
              </span>
              {" / "}
              <span className="font-mono">₹{total.toLocaleString("en-IN")}</span>
              {" Allocated"}
            </p>
            <span className="hidden h-3.5 w-px bg-[#E5E7EB] sm:inline-block" />
            <p className="text-[#6B7280]">
              <span className="font-bold text-[#111827]">
                {creatorsSelected}/{creatorsNeeded}
              </span>{" "}
              Creators Selected
            </p>
            <span className="ml-auto text-[12px] font-medium text-[#9CA3AF]">
              {pct}%
            </span>
          </div>
          <div className="relative h-2.5 overflow-hidden rounded-full bg-[#E5E7EB]">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-[#0AAA7E]"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
        <button
          type="button"
          className="inline-flex h-9 shrink-0 items-center justify-center rounded-lg bg-cm-marigold px-3.5 text-[12px] font-semibold text-white hover:bg-[#e05d2c]"
        >
          Lock Escrow
        </button>
      </div>
    </div>
  );
}
