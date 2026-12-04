import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { updatePassword } from "@/features/auth/actions";
import { AuthForm, PasswordField } from "@/features/auth/auth-form";

export default function ResetPasswordPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Choose a new password</CardTitle>
          <CardDescription>
            Use at least 8 characters. You&apos;ll continue to onboarding after
            saving.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AuthForm action={updatePassword} submitLabel="Update password">
            <PasswordField autoComplete="new-password" />
          </AuthForm>
        </CardContent>
      </Card>
    </main>
  );
}
