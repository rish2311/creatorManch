import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { updatePassword } from "@/features/auth/actions";
import { AuthForm, PasswordField } from "@/features/auth/auth-form";

type ResetPasswordPageProps = {
  searchParams: Promise<{ token?: string; error?: string }>;
};

/** URL query (`token` / `error`) is required for the form — allow blocking. */
export const instant = false;

export default async function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;
  const token = params.token ?? "";
  const invalid = Boolean(params.error) || !token;

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Choose a new password</CardTitle>
          <CardDescription>
            Use at least 8 characters. You&apos;ll return to login after saving.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {invalid ? (
            <div className="space-y-3">
              <p className="text-sm text-destructive">
                This reset link is invalid or expired.
              </p>
              <p className="text-center text-sm text-muted-foreground">
                <Link href="/forgot-password" className="text-cm-royal">
                  Request a new reset link
                </Link>
              </p>
            </div>
          ) : (
            <AuthForm action={updatePassword} submitLabel="Update password">
              <input type="hidden" name="token" value={token} />
              <PasswordField autoComplete="new-password" />
            </AuthForm>
          )}
        </CardContent>
      </Card>
    </main>
  );
}
