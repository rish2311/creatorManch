import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { signInWithPassword } from "@/features/auth/actions";
import {
  AuthForm,
  EmailField,
  PasswordField,
} from "@/features/auth/auth-form";
import { GoogleButton } from "@/features/auth/google-button";
import { safeInternalPath } from "@/lib/auth/redirects";

type LoginPageProps = {
  searchParams: Promise<{ next?: string; error?: string; reset?: string }>;
};

/** URL query (`next` / `error` / `reset`) is required for the form — allow blocking. */
export const instant = false;

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const next = safeInternalPath(params.next, "/onboarding");

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome back</CardTitle>
          <CardDescription>
            Sign in to your CreatorManch workspace.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {params.reset === "success" ? (
            <p className="text-sm text-cm-emerald">
              Password updated. Sign in with your new password.
            </p>
          ) : null}
          {params.error ? (
            <p className="text-sm text-destructive">
              {params.error === "suspended"
                ? "This account is suspended."
                : params.error === "pending_deletion"
                  ? "This account is pending deletion."
                  : params.error === "misconfigured"
                    ? "Auth is misconfigured. Check server environment variables."
                    : "Sign-in failed. Please try again."}
            </p>
          ) : null}
          <GoogleButton next={next} />
          <div className="relative text-center text-xs text-muted-foreground">
            <span className="bg-card px-2">or email</span>
          </div>
          <AuthForm action={signInWithPassword} submitLabel="Continue">
            <input type="hidden" name="next" value={next} />
            <EmailField />
            <PasswordField />
          </AuthForm>
          <p className="text-center text-sm text-muted-foreground">
            <Link href="/forgot-password" className="text-cm-royal">
              Forgot password?
            </Link>
          </p>
          <p className="text-center text-sm text-muted-foreground">
            New here?{" "}
            <Link href="/signup" className="font-medium text-cm-royal">
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
