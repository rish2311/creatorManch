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

export default function LoginPage() {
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
          <GoogleButton />
          <div className="relative text-center text-xs text-muted-foreground">
            <span className="bg-card px-2">or email</span>
          </div>
          <AuthForm action={signInWithPassword} submitLabel="Continue">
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
