import { Suspense } from "react";
import { redirect } from "next/navigation";

import { DashboardWidgets } from "@/components/creator-dashboard/dashboard-widgets";
import { OpportunityCards } from "@/components/creator-dashboard/opportunity-cards";
import { ProfileCompletion } from "@/components/creator-dashboard/profile-completion";
import { StatCards } from "@/components/creator-dashboard/stat-cards";
import { computeCompleteness } from "@/features/media-kit/completeness";
import { getCreatorDashboardData } from "@/features/media-kit/queries";
import { requireCreator } from "@/lib/dal";

function formatShortDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function getGreeting(now: Date): string {
  const hour = now.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

async function CreatorDashboardContent() {
  const session = await requireCreator().catch(() => null);
  if (!session) {
    redirect("/login?next=/dashboard");
  }

  const data = await getCreatorDashboardData(session.authUserId);
  if (!data) {
    redirect("/onboarding");
  }

  const { kit, deals, activeCampaigns } = data;
  const fullName = kit.owner?.fullName ?? session.appUser.fullName;
  const firstName = fullName.trim().split(/\s+/)[0] || "there";
  const now = new Date();

  const completeness = computeCompleteness({
    headline: kit.profile.headline,
    bio: kit.profile.bio,
    city: kit.profile.city,
    niches: kit.profile.niches,
    languages: kit.profile.languages,
    socialCount: kit.socialAccounts.length,
    packageCount: kit.packages.filter((pkg) => pkg.isActive).length,
  });

  const followerValues = kit.socialAccounts
    .map((account) => account.followerCount)
    .filter((count): count is number => count != null);
  const totalReach =
    followerValues.length > 0
      ? followerValues.reduce((sum, count) => sum + count, 0)
      : null;

  const activePackagesCount = kit.packages.filter((pkg) => pkg.isActive).length;
  const paidDeals = deals.filter((deal) => deal.stage === "paid_out");
  const activeDeals = deals.filter((deal) => deal.stage !== "paid_out");
  const completedCollabsCount =
    kit.profile.completedCollabsCount ?? paidDeals.length;
  const earningsPaise = paidDeals.reduce(
    (sum, deal) => sum + deal.agreedAmountPaise,
    0,
  );

  const deadlines = activeDeals.slice(0, 4).map((deal) => ({
    id: deal.id,
    label: `${deal.campaignTitle} (${formatShortDate(deal.deadline)})`,
    done: deal.stage === "approved_live",
  }));

  const activities = deals.slice(0, 3).map((deal) => ({
    id: deal.id,
    brand: deal.brandName,
    time: formatShortDate(deal.createdAt),
    preview: `${deal.campaignTitle} · ${deal.stage.replaceAll("_", " ")}`,
  }));

  const monthFormatter = new Intl.DateTimeFormat("en-US", { month: "short" });
  const chartData = Array.from({ length: 6 }, (_, index) => {
    const monthDate = new Date(
      now.getFullYear(),
      now.getMonth() - (5 - index),
      1,
    );
    const monthPaid = paidDeals.filter(
      (deal) =>
        deal.createdAt.getFullYear() === monthDate.getFullYear() &&
        deal.createdAt.getMonth() === monthDate.getMonth(),
    );
    return {
      month: monthFormatter.format(monthDate),
      earningsInr: Math.round(
        monthPaid.reduce((sum, deal) => sum + deal.agreedAmountPaise, 0) / 100,
      ),
      collabs: monthPaid.length,
    };
  });

  return (
    <div className="px-4 py-3 sm:px-5 lg:px-5 lg:py-3.5">
      <header className="mb-3 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[22px] leading-tight font-bold tracking-tight text-cm-indigo lg:text-[24px]">
            {getGreeting(now)}, {firstName}!
          </h1>
          <p className="mt-0.5 text-[11px] text-[#6B7280]">
            Today&apos;s date: {formatShortDate(now)}
          </p>
        </div>
        <ProfileCompletion
          percent={completeness.percent}
          isPublished={kit.profile.isPublished}
          username={kit.profile.username}
        />
      </header>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-start">
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <StatCards
            totalReach={totalReach}
            socialAccountsCount={kit.socialAccounts.length}
            isPublished={kit.profile.isPublished}
            activePackagesCount={activePackagesCount}
            completedCollabsCount={completedCollabsCount}
            activeDealsCount={activeDeals.length}
            earningsPaise={earningsPaise}
          />
          <OpportunityCards opportunities={activeCampaigns} />
        </div>
        <DashboardWidgets
          deadlines={deadlines}
          activities={activities}
          chartData={chartData}
          totalEarningsPaise={earningsPaise}
        />
      </div>
    </div>
  );
}

export default function CreatorDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="px-5 py-6 text-sm text-muted-foreground">
          Loading dashboard…
        </div>
      }
    >
      <CreatorDashboardContent />
    </Suspense>
  );
}
