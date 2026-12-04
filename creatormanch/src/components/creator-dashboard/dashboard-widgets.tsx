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

import { cn } from "@/lib/utils";

const deadlines = [
  {
    id: "1",
    label: "Bunaai draft submission (Dec 8)",
    done: true,
  },
  {
    id: "2",
    label: "Skincare review (Dec 11)",
    done: false,
  },
];

const messages = [
  {
    id: "1",
    brand: "Bunaai",
    time: "1h 30",
    preview: "Preview text Bunaai festive…",
    logoBg: "#8B5E3C",
  },
  {
    id: "2",
    brand: "Minimalist",
    time: "7h ago",
    preview: "Preview's skincare UGC",
    logoBg: "#D4D4D8",
    logoDark: true,
  },
];

const chartData = [
  { month: "Jul", earnings: 98000, collabs: 62000 },
  { month: "Aug", earnings: 112000, collabs: 78000 },
  { month: "Sep", earnings: 105000, collabs: 90000 },
  { month: "Oct", earnings: 148000, collabs: 110000 },
  { month: "Nov", earnings: 172000, collabs: 135000 },
  { month: "Dec", earnings: 210000, collabs: 160000 },
];

export function DashboardWidgets() {
  return (
    <aside className="flex w-full flex-col overflow-hidden rounded-xl border border-[#E8E7EF] bg-white shadow-[0_1px_3px_rgba(27,30,54,0.05)] lg:w-[248px] lg:shrink-0">
      <section className="border-b border-[#F1F0F5] p-3">
        <h2 className="mb-2 text-[13px] font-bold text-cm-indigo">
          Upcoming Deadlines
        </h2>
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
      </section>

      <section className="border-b border-[#F1F0F5] p-3">
        <h2 className="mb-2 text-[13px] font-bold text-cm-indigo">
          Recent Brand Messages
        </h2>
        <ul className="space-y-2.5">
          {messages.map((msg) => (
            <li key={msg.id} className="flex gap-2">
              <div
                className={cn(
                  "flex size-8 shrink-0 items-center justify-center rounded-full px-1 text-center text-[6px] leading-tight font-semibold text-white",
                  msg.logoDark && "text-[#3F3F46]",
                )}
                style={{ backgroundColor: msg.logoBg }}
              >
                {msg.brand}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline justify-between gap-2">
                  <p className="truncate text-[12px] font-semibold text-cm-indigo">
                    {msg.brand}
                  </p>
                  <span className="shrink-0 text-[10px] text-[#9CA3AF]">
                    {msg.time}
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[10px] text-[#6B7280]">
                  {msg.preview}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="p-3">
        <div className="mb-1.5">
          <h2 className="text-[13px] font-bold text-cm-indigo">
            6-Month Overview
          </h2>
          <p className="text-[10px] text-[#9CA3AF]">(Last 6 Months)</p>
        </div>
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
                dataKey="collabs"
                stroke="#2D3394"
                strokeWidth={2}
                fill="transparent"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="earnings"
                stroke="#10B981"
                strokeWidth={2}
                fill="url(#earningsFill)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <p className="mt-0.5 text-right text-[11px] font-bold text-cm-indigo">
          Total: ₹8,72,000
        </p>
      </section>
    </aside>
  );
}
