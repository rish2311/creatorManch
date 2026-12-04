import { Suspense } from "react";
import { notFound } from "next/navigation";

import { ProofPill } from "@/components/shared/proof-pill";
import { VerifiedBadge } from "@/components/shared/verified-badge";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type PublicProfilePageProps = {
  params: Promise<{ username: string }>;
};

async function PublicProfileContent({ params }: PublicProfilePageProps) {
  const { username } = await params;

  if (!username) {
    notFound();
  }

  return (
    <main className="mx-auto w-full max-w-4xl px-6 py-12">
      <div className="mb-8 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-3xl font-bold tracking-tight text-cm-indigo capitalize">
            {username}
          </h1>
          <VerifiedBadge />
        </div>
        <p className="text-muted-foreground">
          Live Media Kit scaffold — wire Drizzle creator profile data next.
        </p>
        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">Fashion</Badge>
          <Badge variant="secondary">Lifestyle</Badge>
          <Badge variant="secondary">Bengaluru</Badge>
        </div>
      </div>

      <div className="mb-8 flex flex-wrap gap-2">
        <ProofPill label="Engagement" value="4.8%" />
        <ProofPill label="Collabs" value="24" />
        <ProofPill label="On-time" value="98%" />
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Rate card</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm text-muted-foreground">
          <p>
            Package shelf, audience donut, and featured reels components will
            render here from `creator_packages` + `creator_profiles`.
          </p>
          <p className="font-mono text-base font-semibold text-cm-indigo">
            ₹4,800 · 1 Reel + Story
          </p>
        </CardContent>
      </Card>
    </main>
  );
}

export default function PublicProfilePage(props: PublicProfilePageProps) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-4xl px-6 py-12 text-muted-foreground">
          Loading media kit…
        </main>
      }
    >
      <PublicProfileContent {...props} />
    </Suspense>
  );
}
