import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

import {
  isAuthPublicPath,
  isWorkspacePath,
} from "@/lib/auth/redirects";

/**
 * Optimistic cookie presence check + coarse redirects for Next.js proxy.
 * Authoritative authz still happens in the DAL via auth.api.getSession().
 */
export function updateSession(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = getSessionCookie(request);

  if (
    !sessionCookie &&
    isWorkspacePath(pathname) &&
    pathname !== "/onboarding"
  ) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (sessionCookie && (pathname === "/login" || pathname === "/signup")) {
    // Avoid login↔onboarding bounce when an auth error is being surfaced.
    if (request.nextUrl.searchParams.get("error")) {
      return NextResponse.next();
    }

    const onboardingUrl = request.nextUrl.clone();
    onboardingUrl.pathname = "/onboarding";
    onboardingUrl.search = "";
    return NextResponse.redirect(onboardingUrl);
  }

  if (isAuthPublicPath(pathname)) {
    return NextResponse.next();
  }

  return NextResponse.next({ request });
}
