import { Suspense } from "react";

import { AsciComplianceCard } from "@/components/deal-room/workspace/asci-compliance-card";
import { CampaignBriefCard } from "@/components/deal-room/workspace/campaign-brief-card";
import { DealStageStepper } from "@/components/deal-room/workspace/deal-stage-stepper";
import { IconRail } from "@/components/deal-room/workspace/icon-rail";
import { ReelDraftCard } from "@/components/deal-room/workspace/reel-draft-card";
import { WorkspaceHeader } from "@/components/deal-room/workspace/workspace-header";

function IconRailFallback() {
  return (
    <aside className="flex w-12 shrink-0 flex-col items-center border-r border-[#E5E7EB] bg-white py-3" />
  );
}

export function DealWorkspaceView() {
  return (
    <div className="flex min-h-screen bg-[#F3F4F6]">
      <Suspense fallback={<IconRailFallback />}>
        <IconRail />
      </Suspense>
      <div className="flex min-w-0 flex-1 flex-col">
        <WorkspaceHeader />
        <div className="flex min-h-0 flex-1 flex-col gap-2 px-3 py-2 sm:px-4">
          <DealStageStepper />
          <div className="grid min-h-0 flex-1 grid-cols-1 gap-2 lg:grid-cols-12">
            <div className="flex flex-col gap-2 lg:col-span-5">
              <CampaignBriefCard />
              <AsciComplianceCard />
            </div>
            <div className="min-h-0 lg:col-span-7">
              <ReelDraftCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
