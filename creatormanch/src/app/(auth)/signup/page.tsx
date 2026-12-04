import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { signUpWithPassword } from "@/features/auth/actions";
import {
  AuthForm,
  EmailField,
  PasswordField,
} from "@/features/auth/auth-form";
import { GoogleButton } from "@/features/auth/google-button";
import { PRIVACY_VERSION, TERMS_VERSION } from "@/lib/legal";

export default function SignupPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Register first, then choose Creator or Brand during onboarding.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <GoogleButton label="Sign up with Google" />
          <AuthForm action={signUpWithPassword} submitLabel="Create account">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name</Label>
              <Input id="fullName" name="fullName" required minLength={2} />
            </div>
            <EmailField />
            <PasswordField autoComplete="new-password" />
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
              <input type="checkbox" name="isAdult" className="mt-1" required />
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
          </AuthForm>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link href="/login" className="font-medium text-cm-royal">
              Log in
            </Link>
          </p>
        </CardContent>
      </Card>
    </main>
  );
}
