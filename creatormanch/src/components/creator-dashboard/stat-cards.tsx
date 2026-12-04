import { formatInrFromPaise } from "@/lib/money";
import { cn } from "@/lib/utils";

type StatCardsProps = {
  totalReach: number | null;
  socialAccountsCount: number;
  isPublished: boolean;
  activePackagesCount: number;
  completedCollabsCount: number;
  activeDealsCount: number;
  earningsPaise: number;
};

type StatCard = {
  label: string;
  value: string;
  footer: React.ReactNode;
  valueClassName?: string;
};

function formatReach(count: number | null): string {
  if (count == null || count === 0) return "—";
  if (count >= 1_000_000) {
    const val = count / 1_000_000;
    return `${Number.isInteger(val) ? val : val.toFixed(1)}M`;
  }
  if (count >= 1_000) {
    const val = count / 1_000;
    return `${val >= 100 || Number.isInteger(val) ? Math.round(val) : val.toFixed(1)}K`;
  }
  return count.toLocaleString("en-IN");
}

export function StatCards({
  totalReach,
  socialAccountsCount,
  isPublished,
  activePackagesCount,
  completedCollabsCount,
  activeDealsCount,
  earningsPaise,
}: StatCardsProps) {
  const stats: StatCard[] = [
    {
      label: "Total Reach",
      value: formatReach(totalReach),
      footer: (
        <span className="text-[11px] font-medium text-[#9CA3AF]">
          {socialAccountsCount > 0
            ? `${socialAccountsCount} linked ${socialAccountsCount === 1 ? "account" : "accounts"}`
            : "No social accounts"}
        </span>
      ),
    },
    {
      label: "Media Kit",
      value: isPublished ? "Published" : "Draft",
      footer: (
        <span
          className={cn(
            "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
            isPublished
              ? "bg-[#D1FAE5] text-[#059669]"
              : "bg-[#FEF3C7] text-[#B45309]",
          )}
        >
          {activePackagesCount}{" "}
          {activePackagesCount === 1 ? "active package" : "active packages"}
        </span>
      ),
    },
    {
      label: "Completed Collabs",
      value: String(completedCollabsCount),
      footer: (
        <span className="text-[11px] font-medium text-[#9CA3AF]">
          {activeDealsCount > 0
            ? `${activeDealsCount} active in pipeline`
            : "No active deals"}
        </span>
      ),
    },
    {
      label: "Earnings",
      value: formatInrFromPaise(earningsPaise),
      valueClassName: earningsPaise > 0 ? "text-[#059669]" : undefined,
      footer: (
        <span className="text-[11px] font-medium text-[#9CA3AF]">
          {earningsPaise > 0 ? "Total paid out" : "No payouts yet"}
        </span>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
      {stats.map((stat) => (
        <article
          key={stat.label}
          className="flex flex-col gap-1 rounded-xl border border-[#E8E7EF] bg-white px-3 py-2.5 shadow-[0_1px_3px_rgba(27,30,54,0.05)]"
        >
          <p className="text-[10px] font-medium text-[#6B7280]">{stat.label}</p>
          <p
            className={cn(
              "text-[18px] leading-none font-bold tracking-tight text-cm-indigo",
              stat.valueClassName,
            )}
          >
            {stat.value}
          </p>
          <div className="mt-auto pt-0.5">{stat.footer}</div>
        </article>
      ))}
    </div>
  );
}
