import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function OnboardingPage() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col justify-center gap-8 px-6 py-12">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-cm-indigo">
          Choose your role
        </h1>
        <p className="text-muted-foreground">
          CreatorManch supports creators and brands on the same account switch.
        </p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>I&apos;m a Creator</CardTitle>
            <CardDescription>
              Publish a Live Media Kit and get matched to brand briefs.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" asChild>
              <Link href="/creator/dashboard">Continue as Creator</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>I&apos;m a Brand</CardTitle>
            <CardDescription>
              Launch campaigns, shortlist creators, and fund escrow deals.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full" variant="outline" asChild>
              <Link href="/brand/campaigns">Continue as Brand</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
