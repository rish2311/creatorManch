import Link from "next/link";

import { Navbar } from "@/components/shared/navbar";
import { Button } from "@/components/ui/button";

export default function MarketingHomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center gap-8 px-6 py-16">
        <div className="max-w-2xl space-y-4">
          <p className="text-sm font-semibold tracking-wide text-cm-royal uppercase">
            India’s verified creator marketplace
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-cm-indigo sm:text-5xl">
            Discover creators. Collaborate with confidence.
          </h1>
          <p className="max-w-xl text-lg text-muted-foreground">
            India&apos;s professional network for creators and brands
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link href="/signup">Get started</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link href="/login">Log in</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
