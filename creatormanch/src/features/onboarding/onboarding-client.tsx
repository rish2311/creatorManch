"use client";

import { useActionState } from "react";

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
  acceptConsents,
  completeBrandBasics,
  completeCreatorBasics,
  selectRole,
  type OnboardingActionState,
} from "@/features/onboarding/actions";
import { PRIVACY_VERSION, TERMS_VERSION } from "@/lib/legal";

type OnboardingClientProps = {
  step: "auth_complete" | "role_pending" | "profile_pending" | "complete";
  role: "creator" | "brand" | null;
  fullName: string;
  consentsComplete: boolean;
};

const initial: OnboardingActionState = {};

export function OnboardingClient({
  step,
  role,
  fullName,
  consentsComplete,
}: OnboardingClientProps) {
  const showConsents = !consentsComplete;
  const showRole =
    consentsComplete &&
    (step === "role_pending" || step === "auth_complete" || !role);
  const showCreator =
    consentsComplete && role === "creator" && step === "profile_pending";
  const showBrand =
    consentsComplete && role === "brand" && step === "profile_pending";

  const [consentState, consentAction, consentPending] = useActionState(
    acceptConsents,
    initial,
  );
  const [roleState, roleAction, rolePending] = useActionState(
    selectRole,
    initial,
  );
  const [creatorState, creatorAction, creatorPending] = useActionState(
    completeCreatorBasics,
    initial,
  );
  const [brandState, brandAction, brandPending] = useActionState(
    completeBrandBasics,
    initial,
  );

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-8 px-6 py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-cm-indigo">
          {showConsents
            ? "Confirm legal requirements"
            : showRole
              ? "Choose your role"
              : "Finish your profile"}
        </h1>
        <p className="text-muted-foreground">
          Onboarding is resumable — you can refresh safely and continue where
          you left off.
        </p>
      </div>

      {showConsents ? (
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle>Terms & privacy</CardTitle>
            <CardDescription>
              Required for email and Google accounts before role selection.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={consentAction} className="space-y-4">
              <label className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  name="acceptTerms"
                  className="mt-1"
                  required
                />
                <span>
                  I agree to the Terms of Use (version {TERMS_VERSION}).
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  name="acceptPrivacy"
                  className="mt-1"
                  required
                />
                <span>
                  I acknowledge the Privacy Notice (version {PRIVACY_VERSION}).
                </span>
              </label>
              <label className="flex items-start gap-2 text-sm">
                <input
                  type="checkbox"
                  name="isAdult"
                  className="mt-1"
                  required
                />
                <span>I confirm I am 18 years or older.</span>
              </label>
              <label className="flex items-start gap-2 text-sm text-muted-foreground">
                <input
                  type="checkbox"
                  name="marketingConsent"
                  className="mt-1"
                />
                <span>Optional: send me product updates by email.</span>
              </label>
              {consentState.error ? (
                <p className="text-sm text-destructive">{consentState.error}</p>
              ) : null}
              <Button type="submit" disabled={consentPending}>
                Continue
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {showRole ? (
        <div className="grid gap-4 md:grid-cols-2">
          <form action={roleAction}>
            <Card>
              <CardHeader>
                <CardTitle>I&apos;m a Creator</CardTitle>
                <CardDescription>
                  Publish a Live Media Kit brands can trust.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <input type="hidden" name="role" value="creator" />
                <Button className="w-full" type="submit" disabled={rolePending}>
                  Continue as Creator
                </Button>
              </CardContent>
            </Card>
          </form>
          <form action={roleAction}>
            <Card>
              <CardHeader>
                <CardTitle>I&apos;m a Brand</CardTitle>
                <CardDescription>
                  Find creators and collaborate with transparent terms.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <input type="hidden" name="role" value="brand" />
                <Button
                  className="w-full"
                  variant="outline"
                  type="submit"
                  disabled={rolePending}
                >
                  Continue as Brand
                </Button>
              </CardContent>
            </Card>
          </form>
          {roleState.error ? (
            <p className="text-sm text-destructive md:col-span-2">
              {roleState.error}
            </p>
          ) : null}
        </div>
      ) : null}

      {showCreator ? (
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle>Creator basics</CardTitle>
            <CardDescription>
              Pick a public username. You can finish the full media kit next.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={creatorAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Display name</Label>
                <Input
                  id="fullName"
                  name="fullName"
                  defaultValue={fullName}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  name="username"
                  placeholder="ananya"
                  required
                  minLength={3}
                />
              </div>
              {creatorState.error ? (
                <p className="text-sm text-destructive">{creatorState.error}</p>
              ) : null}
              <Button type="submit" disabled={creatorPending}>
                Continue to media kit
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : null}

      {showBrand ? (
        <Card className="max-w-lg">
          <CardHeader>
            <CardTitle>Brand basics</CardTitle>
            <CardDescription>
              Discovery launches next sprint — set your brand identity now.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form action={brandAction} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="brandName">Brand name</Label>
                <Input id="brandName" name="brandName" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="handle">Handle</Label>
                <Input id="handle" name="handle" required minLength={3} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="websiteUrl">Website (optional)</Label>
                <Input id="websiteUrl" name="websiteUrl" type="url" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category (optional)</Label>
                <Input id="category" name="category" />
              </div>
              {brandState.error ? (
                <p className="text-sm text-destructive">{brandState.error}</p>
              ) : null}
              <Button type="submit" disabled={brandPending}>
                Enter brand workspace
              </Button>
            </form>
          </CardContent>
        </Card>
      ) : null}
    </main>
  );
}
