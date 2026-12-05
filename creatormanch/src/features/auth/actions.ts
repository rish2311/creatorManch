"use server";

import { APIError } from "better-auth/api";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { user as authUser } from "@/db/schema";
import { ensureAppUser } from "@/features/auth/ensure-user";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  signupSchema,
} from "@/features/auth/schemas";
import { auth } from "@/lib/auth";
import { mapAuthErrorMessage } from "@/lib/auth/errors-map";
import { safeInternalPath } from "@/lib/auth/redirects";

function appUrl() {
  return (
    process.env.BETTER_AUTH_URL ??
    process.env.NEXT_PUBLIC_APP_URL ??
    "http://localhost:3000"
  );
}

export type AuthActionState = {
  error?: string;
  success?: string;
};

function errorMessage(error: unknown): string {
  if (error instanceof APIError) {
    return mapAuthErrorMessage(error.message);
  }
  if (error instanceof Error) {
    return mapAuthErrorMessage(error.message);
  }
  return "Something went wrong. Please try again.";
}

function isNextRedirect(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof (error as { digest?: unknown }).digest === "string" &&
    String((error as { digest: string }).digest).startsWith("NEXT_REDIRECT")
  );
}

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

  let signedIn = false;

  try {
    const result = await auth.api.signUpEmail({
      body: {
        email: parsed.data.email,
        password: parsed.data.password,
        name: parsed.data.fullName,
        callbackURL: `${appUrl()}/onboarding`,
      },
      headers: await headers(),
    });

    signedIn = Boolean(result.token);
  } catch (error) {
    if (isNextRedirect(error)) throw error;
    return { error: errorMessage(error) };
  }

  // Resolve the real auth row by email so synthetic enumeration responses
  // never create orphan application users.
  const [persisted] = await db
    .select({ id: authUser.id })
    .from(authUser)
    .where(eq(authUser.email, parsed.data.email))
    .limit(1);

  if (persisted) {
    await ensureAppUser({
      id: persisted.id,
      email: parsed.data.email,
      fullName: parsed.data.fullName,
      termsAccepted: true,
      privacyAccepted: true,
      isAdultConfirmed: true,
      marketingConsent: parsed.data.marketingConsent,
    });
  }

  if (signedIn) {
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

  const next = safeInternalPath(
    String(formData.get("next") || ""),
    "/onboarding",
  );

  try {
    const result = await auth.api.signInEmail({
      body: {
        email: parsed.data.email,
        password: parsed.data.password,
      },
      headers: await headers(),
    });

    if (result.user) {
      await ensureAppUser({
        id: result.user.id,
        email: result.user.email,
        fullName: result.user.name,
      });
    }
  } catch (error) {
    if (isNextRedirect(error)) throw error;
    return { error: errorMessage(error) };
  }

  redirect(next);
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

  try {
    await auth.api.requestPasswordReset({
      body: {
        email: parsed.data.email,
        redirectTo: `${appUrl()}/reset-password`,
      },
    });
  } catch (error) {
    const mapped = errorMessage(error);
    if (mapped.includes("Too many attempts") || mapped.includes("Captcha")) {
      return { error: mapped };
    }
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

  const token = String(formData.get("token") || "");
  if (!token) {
    return {
      error: "Reset link is missing or expired. Request a new one.",
    };
  }

  try {
    await auth.api.resetPassword({
      body: {
        newPassword: parsed.data.password,
        token,
      },
    });
  } catch (error) {
    if (isNextRedirect(error)) throw error;
    return { error: errorMessage(error) };
  }

  redirect("/login?reset=success");
}

export async function signOut() {
  await auth.api.signOut({
    headers: await headers(),
  });
  redirect("/");
}
