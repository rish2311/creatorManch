import { DashboardWidgets } from "@/components/creator-dashboard/dashboard-widgets";
import { OpportunityCards } from "@/components/creator-dashboard/opportunity-cards";
import { ProfileCompletion } from "@/components/creator-dashboard/profile-completion";
import { StatCards } from "@/components/creator-dashboard/stat-cards";

export default function CreatorDashboardPage() {
  return (
    <div className="px-4 py-3 sm:px-5 lg:px-5 lg:py-3.5">
      <header className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[22px] leading-tight font-bold tracking-tight text-cm-indigo lg:text-[24px]">
            Good morning, Ananya! 🌊
          </h1>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">
            Today&apos;s date : May 12, 2023
          </p>
        </div>
        <ProfileCompletion percent={80} />
      </header>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <StatCards />
          <OpportunityCards />
        </div>
        <DashboardWidgets />
      </div>
    </div>
  );
}
