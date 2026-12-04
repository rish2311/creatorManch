"use client";

import Link from "next/link";
import { useActionState, useState, useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  addPackage,
  addPortfolioItem,
  setPublishState,
  updateMediaKitProfile,
  uploadAvatar,
  upsertSocialAccount,
  type MediaKitActionState,
} from "@/features/media-kit/actions";
import { formatInrFromPaise } from "@/lib/money";

type MediaKitEditorProps = {
  profile: {
    username: string;
    headline: string | null;
    bio: string | null;
    city: string | null;
    languages: string[];
    niches: string[];
    isPublished: boolean;
    avgEngagementRate: string | null;
    topAudienceCity: string | null;
    topAudienceCityPct: number | null;
    femaleAudiencePct: number | null;
  };
  completeness: { percent: number; missing: string[] };
  packages: Array<{
    id: string;
    title: string;
    pricePaise: number;
    deliveryDays: number;
    revisionsIncluded: number;
    usageRights: string;
  }>;
  socialAccounts: Array<{
    platform: string;
    profileUrl: string;
    followerCount: number | null;
  }>;
  portfolio: Array<{ id: string; title: string; externalUrl: string }>;
  avatarUrl: string | null;
};

const initial: MediaKitActionState = {};

function ActionMessage({ state }: { state: MediaKitActionState }) {
  if (state.error) {
    return <p className="text-sm text-destructive">{state.error}</p>;
  }
  if (state.success) {
    return <p className="text-sm text-cm-emerald">{state.success}</p>;
  }
  return null;
}

export function MediaKitEditor({
  profile,
  completeness,
  packages,
  socialAccounts,
  portfolio,
  avatarUrl,
}: MediaKitEditorProps) {
  const [profileState, profileAction] = useActionState(
    updateMediaKitProfile,
    initial,
  );
  const [socialState, socialAction] = useActionState(
    upsertSocialAccount,
    initial,
  );
  const [portfolioState, portfolioAction] = useActionState(
    addPortfolioItem,
    initial,
  );
  const [packageState, packageAction] = useActionState(addPackage, initial);
  const [avatarState, avatarAction] = useActionState(uploadAvatar, initial);
  const [publishState, setPublishActionState] =
    useState<MediaKitActionState>(initial);
  const [publishPending, startPublishTransition] = useTransition();

  function handlePublish(publish: boolean) {
    startPublishTransition(async () => {
      const result = await setPublishState(publish);
      setPublishActionState(result);
    });
  }

  return (
    <div className="space-y-6 px-4 py-4 lg:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-cm-indigo">Media kit editor</h1>
          <p className="text-sm text-muted-foreground">
            Completeness {completeness.percent}%
            {completeness.missing.length
              ? ` · Missing: ${completeness.missing.join(", ")}`
              : " · Ready to publish"}
          </p>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="flex items-center gap-2">
            {profile.isPublished ? (
              <Button variant="ghost" size="sm" asChild>
                <Link href={`/${profile.username}`}>View public kit</Link>
              </Button>
            ) : null}
            <Button
              type="button"
              variant="outline"
              disabled={publishPending}
              onClick={() => handlePublish(false)}
            >
              Unpublish
            </Button>
            <Button
              type="button"
              disabled={publishPending}
              onClick={() => handlePublish(true)}
            >
              {profile.isPublished ? "Published" : "Publish"}
            </Button>
          </div>
          <ActionMessage state={publishState} />
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Identity</CardTitle>
          <CardDescription>
            Stored privately; public visitors only see a published kit.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt="Avatar preview"
              className="size-16 rounded-full object-cover"
            />
          ) : null}
          <form action={avatarAction} className="flex flex-wrap items-end gap-3">
            <div className="space-y-2">
              <Label htmlFor="avatar">Avatar (max 2MB)</Label>
              <Input id="avatar" name="avatar" type="file" accept="image/*" />
            </div>
            <Button type="submit">Upload avatar</Button>
            <ActionMessage state={avatarState} />
          </form>
          <form action={profileAction} className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                name="username"
                defaultValue={profile.username}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="headline">Headline</Label>
              <Input
                id="headline"
                name="headline"
                defaultValue={profile.headline ?? ""}
              />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="bio">Bio</Label>
              <Input id="bio" name="bio" defaultValue={profile.bio ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" name="city" defaultValue={profile.city ?? ""} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="niches">Niches (comma separated)</Label>
              <Input
                id="niches"
                name="niches"
                defaultValue={profile.niches.join(", ")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="languages">Languages (comma separated)</Label>
              <Input
                id="languages"
                name="languages"
                defaultValue={profile.languages.join(", ")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="avgEngagementRate">Engagement % (optional)</Label>
              <Input
                id="avgEngagementRate"
                name="avgEngagementRate"
                defaultValue={profile.avgEngagementRate ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="topAudienceCity">Top audience city</Label>
              <Input
                id="topAudienceCity"
                name="topAudienceCity"
                defaultValue={profile.topAudienceCity ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="topAudienceCityPct">Top city %</Label>
              <Input
                id="topAudienceCityPct"
                name="topAudienceCityPct"
                defaultValue={profile.topAudienceCityPct ?? ""}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="femaleAudiencePct">Female audience %</Label>
              <Input
                id="femaleAudiencePct"
                name="femaleAudiencePct"
                defaultValue={profile.femaleAudiencePct ?? ""}
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit">Save profile</Button>
              <ActionMessage state={profileState} />
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Social accounts</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-1 text-sm text-muted-foreground">
            {socialAccounts.map((account) => (
              <li key={account.platform}>
                {account.platform}: {account.profileUrl}
                {account.followerCount != null
                  ? ` · ${account.followerCount} followers`
                  : ""}
              </li>
            ))}
          </ul>
          <form action={socialAction} className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="platform">Platform</Label>
              <select
                id="platform"
                name="platform"
                className="h-9 w-full rounded-md border px-3 text-sm"
                defaultValue="instagram"
              >
                <option value="instagram">Instagram</option>
                <option value="youtube">YouTube</option>
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="profileUrl">Profile URL</Label>
              <Input id="profileUrl" name="profileUrl" type="url" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="handle">Handle</Label>
              <Input id="handle" name="handle" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="followerCount">Followers (optional)</Label>
              <Input id="followerCount" name="followerCount" />
            </div>
            <div className="md:col-span-2">
              <Button type="submit">Save social</Button>
              <ActionMessage state={socialState} />
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Portfolio</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-1 text-sm">
            {portfolio.map((item) => (
              <li key={item.id}>
                <a
                  href={item.externalUrl}
                  className="text-cm-royal underline"
                  target="_blank"
                  rel="noreferrer"
                >
                  {item.title}
                </a>
              </li>
            ))}
          </ul>
          <form action={portfolioAction} className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="externalUrl">External URL</Label>
              <Input id="externalUrl" name="externalUrl" type="url" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="thumbnail">Thumbnail (max 5MB, private)</Label>
              <Input
                id="thumbnail"
                name="thumbnail"
                type="file"
                accept="image/*"
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit">Add portfolio item</Button>
              <ActionMessage state={portfolioState} />
            </div>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Rate card packages</CardTitle>
          <CardDescription>Prices are stored as integer paise.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <ul className="space-y-2 text-sm">
            {packages.map((pkg) => (
              <li key={pkg.id} className="rounded-md border p-3">
                <p className="font-medium">{pkg.title}</p>
                <p className="font-mono text-cm-indigo">
                  {formatInrFromPaise(pkg.pricePaise)} · {pkg.deliveryDays}d ·{" "}
                  {pkg.revisionsIncluded} revisions · {pkg.usageRights}
                </p>
              </li>
            ))}
          </ul>
          <form action={packageAction} className="grid gap-3 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="pkgTitle">Title</Label>
              <Input id="pkgTitle" name="title" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="priceInr">Price (INR)</Label>
              <Input id="priceInr" name="priceInr" type="number" min={1} required />
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="description">Description</Label>
              <Input id="description" name="description" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="deliveryDays">Delivery days</Label>
              <Input
                id="deliveryDays"
                name="deliveryDays"
                type="number"
                defaultValue={5}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="revisionsIncluded">Revisions</Label>
              <Input
                id="revisionsIncluded"
                name="revisionsIncluded"
                type="number"
                defaultValue={1}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="usageRights">Usage rights</Label>
              <select
                id="usageRights"
                name="usageRights"
                className="h-9 w-full rounded-md border px-3 text-sm"
                defaultValue="organic_only"
              >
                <option value="organic_only">Organic only</option>
                <option value="paid_30d">Paid 30 days</option>
                <option value="paid_90d">Paid 90 days</option>
                <option value="paid_180d">Paid 180 days</option>
                <option value="perpetual_whitelisting">
                  Perpetual whitelisting
                </option>
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="deliverablesJson">Deliverables JSON</Label>
              <Input
                id="deliverablesJson"
                name="deliverablesJson"
                defaultValue='[{"platform":"instagram","format":"reel","quantity":1}]'
                required
              />
            </div>
            <div className="md:col-span-2">
              <Button type="submit">Add package</Button>
              <ActionMessage state={packageState} />
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
