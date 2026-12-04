const AUTH_PUBLIC_PREFIXES = [
  "/login",
  "/signup",
  "/forgot-password",
  "/reset-password",
  "/auth/confirm",
  "/api/auth/callback",
];

const WORKSPACE_PREFIXES = [
  "/dashboard",
  "/media-kit",
  "/opportunities",
  "/home",
  "/settings",
  "/report",
  "/onboarding",
  "/campaigns",
  "/deals",
];

export function isAuthPublicPath(pathname: string): boolean {
  return AUTH_PUBLIC_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function isWorkspacePath(pathname: string): boolean {
  return WORKSPACE_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

/** Prevent open redirects — only relative same-origin paths. */
export function safeInternalPath(
  next: string | null | undefined,
  fallback = "/",
): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("://")) {
    return fallback;
  }
  return next;
}
