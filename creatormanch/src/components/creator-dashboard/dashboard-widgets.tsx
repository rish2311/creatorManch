"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { formatInrFromPaise } from "@/lib/money";
import { cn } from "@/lib/utils";

export type DashboardDeadline = {
  id: string;
  label: string;
  done: boolean;
};

export type DashboardBrandActivity = {
  id: string;
  brand: string;
  time: string;
  preview: string;
};

export type MonthlyOverviewPoint = {
  month: string;
  earningsInr: number;
  collabs: number;
};

type DashboardWidgetsProps = {
  deadlines: DashboardDeadline[];
  activities: DashboardBrandActivity[];
  chartData: MonthlyOverviewPoint[];
  totalEarningsPaise: number;
};

export function DashboardWidgets({
  deadlines,
  activities,
  chartData,
  totalEarningsPaise,
}: DashboardWidgetsProps) {
  return (
    <aside className="flex w-full flex-col overflow-hidden rounded-xl border border-[#E8E7EF] bg-white shadow-[0_1px_3px_rgba(27,30,54,0.05)] lg:w-[248px] lg:shrink-0">
      <section className="border-b border-[#F1F0F5] p-3">
        <h2 className="mb-2 text-[13px] font-bold text-cm-indigo">
          Upcoming Deadlines
        </h2>
        {deadlines.length === 0 ? (
          <p className="text-[11px] text-[#9CA3AF]">No upcoming deadlines.</p>
        ) : (
          <ul className="space-y-2">
            {deadlines.map((item) => (
              <li key={item.id} className="flex items-start gap-2">
                <span
                  className={cn(
                    "mt-0.5 flex size-3.5 shrink-0 items-center justify-center rounded-[3px] border",
                    item.done
                      ? "border-[#2D3394] bg-[#2D3394] text-white"
                      : "border-[#D1D5DB] bg-white",
                  )}
                  aria-hidden
                >
                  {item.done ? (
                    <svg viewBox="0 0 12 12" className="size-2" fill="none">
                      <path
                        d="M2.5 6.2 4.8 8.5 9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  ) : null}
                </span>
                <span
                  className={cn(
                    "text-[11px] leading-snug",
                    item.done
                      ? "text-[#6B7280] line-through decoration-[#9CA3AF]"
                      : "text-[#4B5563]",
                  )}
                >
                  {item.label}
                </span>
                {!item.done ? (
                  <span className="ml-auto mt-1 size-1.5 shrink-0 rounded-full bg-[#9CA3AF]" />
                ) : null}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="border-b border-[#F1F0F5] p-3">
        <h2 className="mb-2 text-[13px] font-bold text-cm-indigo">
          Recent Brand Activity
        </h2>
        {activities.length === 0 ? (
          <p className="text-[11px] text-[#9CA3AF]">No brand activity yet.</p>
        ) : (
          <ul className="space-y-2.5">
            {activities.map((item) => (
              <li key={item.id} className="flex gap-2">
                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#EEF0FF] px-1 text-center text-[10px] font-semibold text-[#2D3394]">
                  {item.brand.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="truncate text-[12px] font-semibold text-cm-indigo">
                      {item.brand}
                    </p>
                    <span className="shrink-0 text-[10px] text-[#9CA3AF]">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-0.5 truncate text-[10px] text-[#6B7280]">
                    {item.preview}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="p-3">
        <div className="mb-1.5">
          <h2 className="text-[13px] font-bold text-cm-indigo">
            6-Month Overview
          </h2>
          <p className="text-[10px] text-[#9CA3AF]">(Last 6 Months)</p>
        </div>
        {totalEarningsPaise === 0 ? (
          <p className="py-4 text-center text-[11px] text-[#9CA3AF]">
            No payouts recorded in the last 6 months.
          </p>
        ) : (
          <div className="h-[110px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={chartData}
                margin={{ top: 4, right: 2, left: -28, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="earningsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#10B981" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#F1F0F5"
                />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#9CA3AF", fontSize: 9 }}
                />
                <YAxis hide />
                <Tooltip
                  contentStyle={{
                    borderRadius: 8,
                    border: "1px solid #E8E7EF",
                    fontSize: 11,
                  }}
                  formatter={(value) =>
                    typeof value === "number"
                      ? [`₹${value.toLocaleString("en-IN")}`, ""]
                      : [value, ""]
                  }
                />
                <Area
                  type="monotone"
                  dataKey="earningsInr"
                  stroke="#10B981"
                  strokeWidth={2}
                  fill="url(#earningsFill)"
                  dot={false}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        )}
        <p className="mt-0.5 text-right text-[11px] font-bold text-cm-indigo">
          Total: {formatInrFromPaise(totalEarningsPaise)}
        </p>
      </section>
    </aside>
  );
}
