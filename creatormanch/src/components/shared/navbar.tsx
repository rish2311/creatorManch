import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="border-b border-border/80 bg-white/80 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="CreatorManch"
            width={28}
            height={28}
            priority
          />
          <span className="text-base font-semibold tracking-tight text-cm-indigo">
            CreatorManch
          </span>
        </Link>
        <nav className="flex items-center gap-2">
          <Button variant="ghost" asChild>
            <Link href="/login">Log in</Link>
          </Button>
          <Button asChild>
            <Link href="/onboarding">Get started</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
