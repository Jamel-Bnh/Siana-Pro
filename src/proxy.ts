import { NextRequest, NextResponse } from "next/server";

import {
  isAuthenticatedRequest,
  getAccessTokenFromRequest,
  getRefreshTokenFromRequest,
  ACCESS_TOKEN_COOKIE,
  ACCESS_TOKEN_READABLE_COOKIE,
  REFRESH_TOKEN_COOKIE,
  ACCESS_TOKEN_MAX_AGE,
  REFRESH_TOKEN_MAX_AGE,
} from "@/lib/auth";
import { apiRefreshToken } from "@/lib/auth-api";
import {
  AUTH_ROUTES,
  DEFAULT_AUTH_REDIRECT,
  PROTECTED_ROUTES,
  isRouteMatch,
} from "@/lib/routes";

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (pathname === "/devenir-pro") {
    return NextResponse.redirect(new URL("/devenir-partenaire", request.url));
  }

  if (pathname === "/privacy") {
    return NextResponse.redirect(new URL("/confidentialite", request.url));
  }

  // Keep compatibility with lowercase dashboard URL on case-sensitive route segment.
  if (pathname === "/espace-artisan/dashboard") {
    return NextResponse.rewrite(new URL("/espace-artisan/Dashboard", request.url));
  }

  // ── Rewrite root to /accueil so the landing page is served at / ──
  if (pathname === "/") {
    return NextResponse.rewrite(new URL("/accueil", request.url));
  }

  const isAuthenticated = isAuthenticatedRequest(request);
  const accessToken = getAccessTokenFromRequest(request);
  const readableAccessToken = request.cookies.get(ACCESS_TOKEN_READABLE_COOKIE)?.value;

  const isProduction = process.env.NODE_ENV === "production";
  const secure = isProduction || process.env.AUTH_COOKIE_SECURE === "true";

  const attachReadableAccessTokenCookie = (response: NextResponse): NextResponse => {
    if (!accessToken || readableAccessToken === accessToken) {
      return response;
    }

    response.cookies.set(ACCESS_TOKEN_READABLE_COOKIE, accessToken, {
      httpOnly: false,
      secure,
      sameSite: "lax",
      path: "/",
      maxAge: ACCESS_TOKEN_MAX_AGE,
    });

    return response;
  };

  const isProtectedRoute = isRouteMatch(pathname, PROTECTED_ROUTES);
  const isAuthRoute = isRouteMatch(pathname, AUTH_ROUTES);

  // ── Try silent refresh if access token is missing but refresh token exists ──
  if (!isAuthenticated && isProtectedRoute) {
    const refreshToken = getRefreshTokenFromRequest(request);

    if (refreshToken) {
      try {
        const { ok, data } = await apiRefreshToken(refreshToken);

        if (ok && data.tokens) {
          // Build a response that continues to the page + sets new cookies
          const response = NextResponse.next();

          response.cookies.set(ACCESS_TOKEN_COOKIE, data.tokens.access_token, {
            httpOnly: true,
            secure,
            sameSite: "lax",
            path: "/",
            maxAge: ACCESS_TOKEN_MAX_AGE,
          });

          response.cookies.set(ACCESS_TOKEN_READABLE_COOKIE, data.tokens.access_token, {
            httpOnly: false,
            secure,
            sameSite: "lax",
            path: "/",
            maxAge: ACCESS_TOKEN_MAX_AGE,
          });

          response.cookies.set(REFRESH_TOKEN_COOKIE, data.tokens.refresh_token, {
            httpOnly: true,
            secure,
            sameSite: "lax",
            path: "/",
            maxAge: REFRESH_TOKEN_MAX_AGE,
          });

          return attachReadableAccessTokenCookie(response);
        }
      } catch {
        // Refresh failed — fall through to redirect
      }
    }
  }

  // ── Redirect unauthenticated users away from protected routes ──
  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url);
    loginUrl.searchParams.set("redirect", `${pathname}${search}`);
    return NextResponse.redirect(loginUrl);
  }

  // ── Redirect authenticated users away from auth routes ──
  if (isAuthRoute && isAuthenticated) {
    return attachReadableAccessTokenCookie(
      NextResponse.redirect(new URL(DEFAULT_AUTH_REDIRECT, request.url)),
    );
  }

  return attachReadableAccessTokenCookie(NextResponse.next());
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};
