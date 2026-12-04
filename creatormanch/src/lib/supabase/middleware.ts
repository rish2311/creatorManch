import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

import {
  isAuthPublicPath,
  isWorkspacePath,
} from "@/lib/auth/redirects";
import { scaffoldsEnabled } from "@/lib/features";

/**
 * UX-only session refresh and coarse redirects.
 * Authoritative authz still happens in the DAL on every sensitive operation.
 * Scaffold denial for /campaigns|/deals is enforced in page layouts via assertScaffoldsEnabled.
 */
export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const { pathname } = request.nextUrl;

  if (!url || !anonKey) {
    return supabaseResponse;
  }

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) => {
          request.cookies.set(name, value);
        });
        supabaseResponse = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) => {
          supabaseResponse.cookies.set(name, value, options);
        });
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const isScaffoldRoute =
    pathname.startsWith("/campaigns") || pathname.startsWith("/deals");
  if (isScaffoldRoute && !scaffoldsEnabled()) {
    // Pages call assertScaffoldsEnabled() → notFound(); keep proxy out of 404 rewriting.
  }

  if (!user && isWorkspacePath(pathname) && pathname !== "/onboarding") {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/login";
    loginUrl.searchParams.set("next", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (user && (pathname === "/login" || pathname === "/signup")) {
    const onboardingUrl = request.nextUrl.clone();
    onboardingUrl.pathname = "/onboarding";
    return NextResponse.redirect(onboardingUrl);
  }

  // Recovery / confirm paths must not bounce into role selection mid-flow.
  if (isAuthPublicPath(pathname)) {
    return supabaseResponse;
  }

  return supabaseResponse;
}
