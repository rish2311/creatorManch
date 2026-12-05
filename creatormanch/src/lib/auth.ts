import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";

import { db } from "@/db";
import * as schema from "@/db/schema";
import { ensureAppUser } from "@/features/auth/ensure-user";
import { sendEmail } from "@/lib/email";

/** Stable fallback when no request host is available (local / scripts). */
function fallbackAppUrl() {
  const explicit =
    process.env.BETTER_AUTH_URL?.trim() ||
    process.env.NEXT_PUBLIC_APP_URL?.trim();
  if (explicit) return explicit;
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "")}`;
  }
  return "http://localhost:3000";
}

const googleClientId = process.env.GOOGLE_CLIENT_ID?.trim();
const googleClientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();

export const auth = betterAuth({
  appName: "CreatorManch",
  // Dynamic host so Vercel preview URLs work; do not hard-pin to localhost.
  baseURL: {
    allowedHosts: [
      "localhost:*",
      "*.vercel.app",
      "creator-manch.vercel.app",
      "creatormanch.in",
      "www.creatormanch.in",
    ],
    protocol: "auto",
    fallback: fallbackAppUrl(),
  },
  // CSRF origin check — must include deployment-specific *.vercel.app hosts.
  trustedOrigins: [
    "http://localhost:3000",
    "https://creator-manch.vercel.app",
    "https://*.vercel.app",
    "https://creator-manch-*-rishabh-mehrotras-projects.vercel.app",
    "https://creatormanch.in",
    "https://www.creatormanch.in",
    ...(process.env.VERCEL_URL
      ? [`https://${process.env.VERCEL_URL.replace(/^https?:\/\//, "")}`]
      : []),
    ...(process.env.BETTER_AUTH_URL ? [process.env.BETTER_AUTH_URL] : []),
    ...(process.env.NEXT_PUBLIC_APP_URL ? [process.env.NEXT_PUBLIC_APP_URL] : []),
  ],
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      ...schema,
      // Better Auth core models (singular) live alongside app `users`.
      user: schema.user,
      session: schema.session,
      account: schema.account,
      verification: schema.verification,
    },
  }),
  advanced: {
    database: {
      generateId: "uuid",
    },
    // Required on Vercel so Host / proto come from the proxy correctly.
    trustedProxyHeaders: true,
  },
  emailAndPassword: {
    enabled: true,
    requireEmailVerification: Boolean(process.env.RESEND_API_KEY),
    sendResetPassword: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: "Reset your CreatorManch password",
        text: `Click the link to reset your password: ${url}`,
      });
    },
  },
  emailVerification: {
    sendVerificationEmail: async ({ user, url }) => {
      void sendEmail({
        to: user.email,
        subject: "Verify your CreatorManch email",
        text: `Click the link to verify your email: ${url}`,
      });
    },
    sendOnSignUp: true,
  },
  socialProviders: {
    ...(googleClientId && googleClientSecret
      ? {
          google: {
            clientId: googleClientId,
            clientSecret: googleClientSecret,
            prompt: "select_account",
          },
        }
      : {}),
  },
  databaseHooks: {
    user: {
      create: {
        after: async (createdUser) => {
          await ensureAppUser({
            id: createdUser.id,
            email: createdUser.email,
            fullName: createdUser.name,
          });
        },
      },
    },
  },
  plugins: [nextCookies()],
});

export type Session = typeof auth.$Infer.Session;
