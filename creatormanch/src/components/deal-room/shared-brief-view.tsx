"use client";

import { useState } from "react";

import { DealRoomHeader } from "@/components/deal-room/deal-room-header";
import { DealRoomTabs } from "@/components/deal-room/deal-room-tabs";
import { DeliverablesChecklist } from "@/components/deal-room/deliverables-checklist";
import { DosDontsCard } from "@/components/deal-room/dos-donts-card";
import { DraftPlayer } from "@/components/deal-room/draft-player";
import { LiveChat } from "@/components/deal-room/live-chat";
import { PaymentTimeline } from "@/components/deal-room/payment-timeline";
import { VersionHistory } from "@/components/deal-room/version-history";

export function SharedBriefView() {
  const [tab, setTab] = useState<"brief" | "timeline">("brief");

  return (
    <div className="min-h-screen bg-[#F7F3F0]">
      <DealRoomHeader />
      <DealRoomTabs active={tab} onChange={setTab} />

      <div className="px-3 py-2 sm:px-4">
        {tab === "brief" ? (
          <div className="grid grid-cols-1 items-start gap-2 lg:grid-cols-12 lg:items-stretch lg:gap-2.5">
            <div className="flex flex-col gap-2 lg:col-span-4">
              <DosDontsCard />
              <DeliverablesChecklist />
            </div>

            <div className="flex flex-col gap-2 lg:col-span-5">
              <DraftPlayer />
              <VersionHistory />
            </div>

            <div className="flex flex-col gap-2 lg:col-span-3 lg:self-stretch">
              <PaymentTimeline />
              <div className="flex min-h-0 flex-1 flex-col">
                <LiveChat />
              </div>
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-3xl rounded-xl border border-[#E5E1DC] bg-white p-6 shadow-[0_1px_2px_rgba(29,29,75,0.04)]">
            <h2 className="text-[16px] font-bold text-[#1D1D4B]">
              Timeline &amp; Checklists
            </h2>
            <p className="mt-2 text-[13px] text-[#6B7280]">
              Milestone dates, revision rounds, and ASCI compliance checks for
              this deal live here. Switch back to Shared Brief for draft review
              and chat.
            </p>
            <div className="mt-5">
              <DeliverablesChecklist />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
