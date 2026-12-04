import Link from "next/link";

import { VerifiedBadge } from "@/components/shared/verified-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatInrFromPaise } from "@/lib/money";

type PublicProfileViewProps = {
  profile: {
    username: string;
    headline: string | null;
    bio: string | null;
    city: string | null;
    niches: string[];
    languages: string[];
    isVerified: boolean;
    avgEngagementRate: string | null;
    topAudienceCity: string | null;
    topAudienceCityPct: number | null;
    femaleAudiencePct: number | null;
  };
  displayName: string;
  avatarUrl: string | null;
  socialAccounts: Array<{
    platform: string;
    profileUrl: string;
    followerCount: number | null;
  }>;
  portfolio: Array<{
    id: string;
    title: string;
    externalUrl: string;
    thumbnailUrl: string | null;
  }>;
  packages: Array<{
    id: string;
    title: string;
    description: string;
    pricePaise: number;
    deliveryDays: number;
    revisionsIncluded: number;
    usageRights: string;
    deliverables: Array<{
      platform: string;
      format: string;
      quantity: number;
    }>;
  }>;
};

export function PublicProfileView({
  profile,
  displayName,
  avatarUrl,
  socialAccounts,
  portfolio,
  packages,
}: PublicProfileViewProps) {
  return (
    <main className="mx-auto w-full max-w-4xl space-y-8 px-6 py-12">
      <div className="flex flex-wrap items-start gap-4">
        {avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={avatarUrl}
            alt=""
            className="size-20 rounded-full object-cover"
          />
        ) : (
          <div className="flex size-20 items-center justify-center rounded-full bg-[#EEF0FF] text-xl font-bold text-cm-royal">
            {displayName.slice(0, 1).toUpperCase()}
          </div>
        )}
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-bold tracking-tight text-cm-indigo">
              {displayName}
            </h1>
            {profile.isVerified ? <VerifiedBadge /> : null}
          </div>
          <p className="text-muted-foreground">@{profile.username}</p>
          {profile.headline ? (
            <p className="text-lg text-cm-indigo">{profile.headline}</p>
          ) : null}
          {profile.bio ? <p className="text-muted-foreground">{profile.bio}</p> : null}
          <div className="flex flex-wrap gap-2">
            {profile.city ? <Badge variant="secondary">{profile.city}</Badge> : null}
            {profile.niches.map((niche) => (
              <Badge key={niche} variant="secondary">
                {niche}
              </Badge>
            ))}
          </div>
        </div>
      </div>

      {(profile.avgEngagementRate ||
        profile.topAudienceCity ||
        profile.femaleAudiencePct != null) && (
        <div className="flex flex-wrap gap-2 text-sm">
          {profile.avgEngagementRate ? (
            <Badge variant="outline">
              Engagement {profile.avgEngagementRate}%
            </Badge>
          ) : null}
          {profile.topAudienceCity && profile.topAudienceCityPct != null ? (
            <Badge variant="outline">
              {profile.topAudienceCityPct}% {profile.topAudienceCity}
            </Badge>
          ) : null}
          {profile.femaleAudiencePct != null ? (
            <Badge variant="outline">
              {profile.femaleAudiencePct}% female audience
            </Badge>
          ) : null}
        </div>
      )}

      {socialAccounts.length > 0 ? (
        <section className="space-y-2">
          <h2 className="text-lg font-semibold text-cm-indigo">Social</h2>
          <ul className="space-y-1 text-sm">
            {socialAccounts.map((account) => (
              <li key={account.platform}>
                <a
                  href={account.profileUrl}
                  className="text-cm-royal underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {account.platform}
                </a>
                {account.followerCount != null
                  ? ` · ${account.followerCount.toLocaleString("en-IN")}`
                  : ""}
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-cm-indigo">Rate card</h2>
        <div className="grid gap-3">
          {packages.map((pkg) => (
            <Card key={pkg.id}>
              <CardHeader>
                <CardTitle className="text-base">{pkg.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <p>{pkg.description}</p>
                <p className="font-mono text-base font-semibold text-cm-indigo">
                  {formatInrFromPaise(pkg.pricePaise)}
                </p>
                <p>
                  {pkg.deliveryDays} days · {pkg.revisionsIncluded} revisions ·{" "}
                  {pkg.usageRights}
                </p>
                <p>
                  {pkg.deliverables
                    .map(
                      (item) =>
                        `${item.quantity}× ${item.platform} ${item.format}`,
                    )
                    .join(", ")}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {portfolio.length > 0 ? (
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-cm-indigo">Featured work</h2>
          <div className="grid gap-3 sm:grid-cols-2">
            {portfolio.map((item) => (
              <a
                key={item.id}
                href={item.externalUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border bg-white p-3 transition hover:border-cm-royal/40"
              >
                {item.thumbnailUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={item.thumbnailUrl}
                    alt=""
                    className="mb-2 aspect-video w-full rounded-lg object-cover"
                  />
                ) : null}
                <p className="font-medium text-cm-indigo">{item.title}</p>
              </a>
            ))}
          </div>
        </section>
      ) : null}

      <div className="flex flex-wrap gap-3 border-t pt-6">
        <Button variant="outline" asChild>
          <Link href={`/report?username=${profile.username}`}>Report profile</Link>
        </Button>
      </div>
    </main>
  );
}
