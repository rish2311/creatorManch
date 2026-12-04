import Link from "next/link";

import { assertScaffoldsEnabled } from "@/lib/scaffold-gate";

export const instant = false;

export default function BrandCampaignsPage() {
  assertScaffoldsEnabled();

  return (
    <div className="space-y-5 px-5 py-5">
      <div>
        <h1 className="text-[22px] font-bold text-[#111827]">Campaigns</h1>
        <p className="mt-1 text-[13px] text-[#6B7280]">
          Scaffold preview — campaign builder ships in Sprint 2.
        </p>
      </div>
      <Link
        href="/campaigns/bengaluru-fashion/match"
        className="block rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] transition-colors hover:border-cm-emerald/40"
      >
        <p className="text-[15px] font-bold text-[#111827]">
          Bengaluru Fashion Launch
        </p>
        <p className="mt-1 text-[12px] text-[#6B7280]">
          Budget ₹25,000 · 5 Reels · 4/5 creators selected
        </p>
        <span className="mt-3 inline-flex h-9 items-center rounded-lg bg-cm-emerald px-3 text-[12px] font-semibold text-white">
          Open match preview
        </span>
      </Link>
    </div>
  );
}
