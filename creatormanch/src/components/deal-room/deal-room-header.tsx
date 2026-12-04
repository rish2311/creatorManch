import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

const meta = [
  { label: "Budget", value: "₹45,000" },
  { label: "Deadline", value: "28 Jan 2025" },
  { label: "Deliverable", value: "1 Instagram Reel" },
  { label: "Usage Rights", value: "Organic + Paid (3 Months)" },
];

export function DealRoomHeader() {
  return (
    <header className="border-b border-[#E5E1DC] bg-white px-3 py-1.5 sm:px-4">
      <div className="flex flex-col gap-1.5">
        <div className="flex min-w-0 items-center gap-x-2.5">
          <Link
            href="/creator/dashboard"
            className="flex shrink-0 items-center gap-1.5"
          >
            <Image
              src="/logo.svg"
              alt="CreatorManch"
              width={22}
              height={22}
              className="size-[22px] rounded-md"
              priority
            />
            <span className="text-[13px] font-bold text-[#1D1D4B]">
              CreatorManch
            </span>
          </Link>

          <nav
            aria-label="Breadcrumb"
            className="flex min-w-0 items-center gap-1 text-[12px]"
          >
            <Link
              href="/creator/dashboard"
              className="shrink-0 font-medium text-[#6B7280] hover:text-[#1D1D4B]"
            >
              Deal Rooms
            </Link>
            <ChevronRight className="size-3 shrink-0 text-[#9CA3AF]" />
            <span className="font-semibold text-[#1D1D4B]">
              Bunaai Festive Collection Reel
            </span>
          </nav>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
          <div className="grid grid-cols-2 gap-x-5 gap-y-1 sm:grid-cols-4">
            {meta.map((item) => (
              <div key={item.label} className="min-w-0">
                <p className="text-[9px] font-medium tracking-wide text-[#9CA3AF] uppercase">
                  {item.label}
                </p>
                <p className="mt-px text-[12px] font-semibold whitespace-nowrap text-[#1D1D4B]">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex h-6 items-center rounded-full bg-[#0A7A52] px-2.5 text-[11px] font-semibold text-white">
              Deal Active
            </span>
            <span className="inline-flex h-6 items-center gap-1 rounded-full border border-[#0A7A52] bg-[#F3FBF7] px-2.5 text-[11px] font-semibold text-[#0A7A52]">
              <svg
                viewBox="0 0 16 16"
                className="size-3.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                aria-hidden
              >
                <path d="M4.5 6.5V5.2c0-1.9 1.6-3.2 3.5-3.2s3.5 1.3 3.5 3.2v1.3" />
                <rect x="3" y="6.5" width="10" height="7" rx="1.5" />
                <path d="M8 9.2v2.2" />
              </svg>
              Escrow Funded
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
