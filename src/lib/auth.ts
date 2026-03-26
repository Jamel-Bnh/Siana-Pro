import type { NextRequest } from "next/server";
import { cookies } from "next/headers";

import { DEFAULT_AUTH_REDIRECT } from "@/lib/routes";

// ── Cookie names ─────────────────────────────────────────────────────────────

export const ACCESS_TOKEN_COOKIE          = "access_token";
export const REFRESH_TOKEN_COOKIE         = "refresh_token";
// Readable (non-HttpOnly) copy so browser JS can attach it as Bearer header
export const ACCESS_TOKEN_READABLE_COOKIE = "access_token_readable";

/** @deprecated kept for backwards compat */
export const AUTH_COOKIE_NAME = ACCESS_TOKEN_COOKIE;

// ── Cookie options ────────────────────────────────────────────────────────────

const isProduction = process.env.NODE_ENV === "production";

const COOKIE_BASE = {
  secure: isProduction || process.env.AUTH_COOKIE_SECURE === "true",
  sameSite: "lax" as const,
  path: "/",
  ...(process.env.AUTH_COOKIE_DOMAIN
    ? { domain: process.env.AUTH_COOKIE_DOMAIN }
    : {}),
};

export const ACCESS_TOKEN_MAX_AGE  = 60 * 15;              // 15 minutes
export const REFRESH_TOKEN_MAX_AGE = 60 * 60 * 24 * 7;    // 7 days

/** @deprecated */
export const AUTH_COOKIE_MAX_AGE = ACCESS_TOKEN_MAX_AGE;

// ── Middleware helpers ────────────────────────────────────────────────────────

export function isAuthenticatedRequest(request: NextRequest): boolean {
  return Boolean(request.cookies.get(ACCESS_TOKEN_COOKIE)?.value);
}

export function getAccessTokenFromRequest(request: NextRequest): string | undefined {
  return request.cookies.get(ACCESS_TOKEN_COOKIE)?.value;
}

export function getRefreshTokenFromRequest(request: NextRequest): string | undefined {
  return request.cookies.get(REFRESH_TOKEN_COOKIE)?.value;
}

// ── Server-side helpers ───────────────────────────────────────────────────────

export async function setAuthCookies(accessToken: string, refreshToken: string) {
  const cookieStore = await cookies();

  // HttpOnly — secure, not readable by JS (for SSR/middleware use)
  cookieStore.set(ACCESS_TOKEN_COOKIE, accessToken, {
    ...COOKIE_BASE,
    httpOnly: true,
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });

  cookieStore.set(REFRESH_TOKEN_COOKIE, refreshToken, {
    ...COOKIE_BASE,
    httpOnly: true,
    maxAge: REFRESH_TOKEN_MAX_AGE,
  });

  // Readable copy — NOT HttpOnly so browser JS can read it and attach
  // as Authorization: Bearer header for direct API calls
  cookieStore.set(ACCESS_TOKEN_READABLE_COOKIE, accessToken, {
    ...COOKIE_BASE,
    httpOnly: false,   // ← intentionally readable by JS
    maxAge: ACCESS_TOKEN_MAX_AGE,
  });
}

export async function clearAuthCookies() {
  const cookieStore = await cookies();
  cookieStore.delete(ACCESS_TOKEN_COOKIE);
  cookieStore.delete(REFRESH_TOKEN_COOKIE);
  cookieStore.delete(ACCESS_TOKEN_READABLE_COOKIE);
}

export async function getAccessToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(ACCESS_TOKEN_COOKIE)?.value;
}

export async function getRefreshToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get(REFRESH_TOKEN_COOKIE)?.value;
}

export async function isAuthenticated(): Promise<boolean> {
  return Boolean(await getAccessToken());
}

// ── Redirect sanitisation ─────────────────────────────────────────────────────

export function sanitizeRedirectPath(
  value: string | null | undefined,
  fallback = DEFAULT_AUTH_REDIRECT,
): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) {
    return fallback;
  }
  return value;
}