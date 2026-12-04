import { ReportForm } from "@/features/moderation/report-form";

type ReportPageProps = {
  searchParams: Promise<{ username?: string }>;
};

export default async function ReportPage({ searchParams }: ReportPageProps) {
  const { username } = await searchParams;

  return (
    <main className="mx-auto w-full max-w-lg space-y-4 px-6 py-12">
      <h1 className="text-2xl font-bold text-cm-indigo">Report a profile</h1>
      <p className="text-sm text-muted-foreground">
        Reports are reviewed manually during the pilot.
      </p>
      <ReportForm defaultUsername={username ?? ""} />
    </main>
  );
}
