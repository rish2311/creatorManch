"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { safeInternalPath } from "@/lib/auth/redirects";

type GoogleButtonProps = {
  next?: string;
  label?: string;
};

export function GoogleButton({
  next = "/onboarding",
  label = "Continue with Google",
}: GoogleButtonProps) {
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onClick() {
    setPending(true);
    setError(null);
    const callbackURL = safeInternalPath(next, "/onboarding");
    const { error: oauthError } = await authClient.signIn.social({
      provider: "google",
      callbackURL,
    });
    if (oauthError) {
      setError(oauthError.message ?? "Google sign-in failed.");
      setPending(false);
    }
  }

  return (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        disabled={pending}
        onClick={onClick}
      >
        {pending ? "Redirecting…" : label}
      </Button>
      {error ? <p className="text-sm text-destructive">{error}</p> : null}
    </div>
  );
}
