import Link from "next/link";

import { formatInrFromPaise } from "@/lib/money";

export type DashboardOpportunity = {
  id: string;
  brandName: string;
  title: string;
  niche: string;
  targetCity: string;
  deliverableSummary: string;
  totalBudgetPaise: number;
};

type OpportunityCardsProps = {
  opportunities: DashboardOpportunity[];
};

export function OpportunityCards({ opportunities }: OpportunityCardsProps) {
  return (
    <section className="min-w-0">
      <h2 className="mb-2 text-[14px] font-bold text-cm-indigo">
        Recommended Opportunities
      </h2>
      {opportunities.length === 0 ? (
        <div className="flex flex-col items-start justify-between gap-3 rounded-xl border border-[#E8E7EF] bg-white p-4 shadow-[0_1px_3px_rgba(27,30,54,0.05)] sm:flex-row sm:items-center">
          <div>
            <p className="text-[13px] font-semibold text-cm-indigo">
              No active campaign opportunities yet
            </p>
            <p className="mt-0.5 text-[11px] text-[#6B7280]">
              Keep your media kit published and up to date so brands can discover
              and invite you to campaigns.
            </p>
          </div>
          <Link
            href="/media-kit"
            className="inline-flex h-8 shrink-0 items-center justify-center rounded-lg bg-[#2D3394] px-3.5 text-[12px] font-semibold text-white transition-colors hover:bg-[#252a7a]"
          >
            Review Media Kit
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {opportunities.map((opp) => (
            <article
              key={opp.id}
              className="flex flex-col rounded-xl border border-[#E8E7EF] bg-white p-3 shadow-[0_1px_3px_rgba(27,30,54,0.05)]"
            >
              <div className="mb-2 flex items-start gap-2.5">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#2D3394] px-1 text-center text-[10px] font-semibold text-white">
                  {opp.brandName.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 pt-0.5">
                  <h3 className="line-clamp-2 text-[12px] leading-snug font-bold text-cm-indigo">
                    {opp.title}
                  </h3>
                  <p className="mt-0.5 text-[11px] text-[#6B7280]">
                    {opp.brandName} · {opp.niche}
                  </p>
                </div>
              </div>

              <div className="mb-2">
                <p className="text-[10px] font-medium text-[#9CA3AF]">Budget</p>
                <p className="mt-0.5 text-[12px] font-semibold text-cm-indigo">
                  {formatInrFromPaise(opp.totalBudgetPaise)}
                </p>
              </div>

              <div className="mb-2.5 min-h-[56px] flex-1">
                <p className="text-[10px] font-medium text-[#9CA3AF]">
                  Deliverables
                </p>
                <p className="mt-1 line-clamp-3 text-[10px] leading-snug text-[#4B5563]">
                  {opp.deliverableSummary}
                </p>
              </div>

              <Link
                href="/opportunities"
                className="mt-auto flex h-8 w-full items-center justify-center rounded-lg bg-[#2D3394] text-[12px] font-semibold text-white transition-colors hover:bg-[#252a7a]"
              >
                View Brief
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
