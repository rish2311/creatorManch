import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { requestPasswordReset } from "@/features/auth/actions";
import { AuthForm, EmailField } from "@/features/auth/auth-form";

export default function ForgotPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Reset password</CardTitle>
          <CardDescription>
            We&apos;ll email you a secure link to choose a new password.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <AuthForm action={requestPasswordReset} submitLabel="Send reset link">
            <EmailField />
          </AuthForm>
          <p className="text-center text-sm text-muted-foreground">
            <Link href="/login" className="text-cm-royal">
              Back to login
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
