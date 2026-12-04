"use server";

import { redirect } from "next/navigation";

import { ensureAppUser } from "@/features/auth/ensure-user";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
} from "@/features/auth/schemas";
import { mapAuthErrorMessage } from "@/lib/auth/supabase-errors";
import { createClient } from "@/lib/supabase/server";

function appUrl() {
  return process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
}

export type AuthActionState = {
  error?: string;
  success?: string;
};

export async function signUpWithPassword(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = signupSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    fullName: formData.get("fullName"),
    acceptTerms: formData.get("acceptTerms") === "on",
    acceptPrivacy: formData.get("acceptPrivacy") === "on",
    isAdult: formData.get("isAdult") === "on",
    marketingConsent: formData.get("marketingConsent") === "on",
  });

  if (!parsed.success) {
    return { error: "Please complete all required fields and consents." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email: parsed.data.email,
    password: parsed.data.password,
    options: {
      data: { full_name: parsed.data.fullName },
      emailRedirectTo: `${appUrl()}/auth/confirm`,
    },
  });

  if (error) {
    return { error: mapAuthErrorMessage(error.message) };
  }

  if (data.user) {
    await ensureAppUser({
      id: data.user.id,
      email: parsed.data.email,
      fullName: parsed.data.fullName,
      termsAccepted: true,
      privacyAccepted: true,
      isAdultConfirmed: true,
      marketingConsent: parsed.data.marketingConsent,
    });
  }

  if (data.session) {
    redirect("/onboarding");
  }

  return {
    success: "Check your email to confirm your account, then log in.",
  };
}

export async function signInWithPassword(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: "Enter a valid email and password." };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword(parsed.data);

  if (error) {
    return { error: mapAuthErrorMessage(error.message) };
  }

  if (data.user) {
    await ensureAppUser({
      id: data.user.id,
      email: data.user.email ?? parsed.data.email,
      fullName: data.user.user_metadata?.full_name,
    });
  }

  redirect("/onboarding");
}

export async function requestPasswordReset(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email"),
  });
  if (!parsed.success) {
    return { error: "Enter a valid email." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
    redirectTo: `${appUrl()}/reset-password`,
  });

  if (error) {
    // Do not reveal whether the account exists; still surface rate-limit clearly.
    const mapped = mapAuthErrorMessage(error.message);
    if (mapped !== error.message) {
      return { error: mapped };
    }
    return { success: "If that email exists, a reset link is on the way." };
  }

  return { success: "If that email exists, a reset link is on the way." };
}

export async function updatePassword(
  _prev: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const parsed = resetPasswordSchema.safeParse({
    password: formData.get("password"),
  });
  if (!parsed.success) {
    return { error: "Password must be at least 8 characters." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.updateUser({
    password: parsed.data.password,
  });

  if (error) {
    return { error: mapAuthErrorMessage(error.message) };
  }

  redirect("/onboarding");
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}
