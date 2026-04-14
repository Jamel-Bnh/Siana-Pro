/* ──────────────────────────────────────────────
 * OAuth Callback Route
 * Handles the redirect from Google/Facebook OAuth.
 * The provider redirects here with a `code`,
 * which is exchanged server-side for tokens.
 * ────────────────────────────────────────────── */

import { NextResponse, type NextRequest } from "next/server";

import { api } from "@/lib/constants";
import {
  ACCESS_TOKEN_COOKIE,
  ACCESS_TOKEN_MAX_AGE,
  ACCESS_TOKEN_READABLE_COOKIE,
  REFRESH_TOKEN_COOKIE,
  REFRESH_TOKEN_MAX_AGE,
  sanitizeRedirectPath,
} from "@/lib/auth";
import { DEFAULT_AUTH_REDIRECT } from "@/lib/routes";

function decodeBase64Url(value: string): string | null {
  if (!value) return null;
  let base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const padLength = base64.length % 4;
  if (padLength) {
    base64 += "=".repeat(4 - padLength);
  }
  try {
    return Buffer.from(base64, "base64").toString("utf8");
  } catch {
    return null;
  }
}

function getRedirectFromState(state?: string): string | undefined {
  if (!state) return undefined;
  const parts = state.split(":");
  if (parts.length < 3) return undefined;
  const decoded = decodeBase64Url(parts[2]);
  return decoded ?? undefined;
}

function isLocalHost(hostname: string | null): boolean {
  if (!hostname) return false;
  return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1";
}

function getHostname(rawUrl: string): string | null {
  try {
    return new URL(rawUrl).hostname;
  } catch {
    return null;
  }
}

function resolveOAuthCallbackBaseUrl(requestOrigin: string): string {
  const configuredHost = getHostname(api);
  const requestHost = getHostname(requestOrigin);

  // In production, avoid localhost API misconfiguration breaking OAuth callback handoff.
  if (isLocalHost(configuredHost) && requestHost && !isLocalHost(requestHost)) {
    return requestOrigin;
  }

  return api.replace(/\/$/, "");
}

function resolveAppOrigin(requestOrigin: string): string {
  const envOrigin =
    process.env.NEXT_PUBLIC_APP_URL ??
    process.env.APP_URL ??
    process.env.NEXT_PUBLIC_SITE_URL ??
    process.env.SITE_URL;

  if (envOrigin) {
    return envOrigin.replace(/\/$/, "");
  }

  return requestOrigin.replace(/\/$/, "");
}

type OAuthTokenExchangeResponse = {
  status?: string;
  tokens?: {
    access_token?: string;
    refresh_token?: string;
  };
};

async function exchangeOAuthCode(
  provider: "google" | "facebook",
  code: string,
  state: string | null,
  baseUrl: string,
): Promise<OAuthTokenExchangeResponse | null> {
  try {
    const response = await fetch(
      `${baseUrl.replace(/\/$/, "")}/api/auth/${provider}/callback`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ code, state }),
        cache: "no-store",
      },
    );

    if (!response.ok) {
      return null;
    }

    const json = (await response.json()) as OAuthTokenExchangeResponse;
    return json;
  } catch {
    return null;
  }
}

function buildOAuthCallbackUrl(
  baseUrl: string,
  provider: "google" | "facebook",
  code: string,
  state?: string | null,
) {
  const callback = new URL(`${baseUrl.replace(/\/$/, "")}/api/auth/${provider}/callback`);
  callback.searchParams.set("code", code);
  if (state) {
    callback.searchParams.set("state", state);
  }

  return callback.toString();
}

function buildCookieOptions(maxAge: number, httpOnly: boolean) {
  const isProduction = process.env.NODE_ENV === "production";
  const secure = isProduction || process.env.AUTH_COOKIE_SECURE === "true";
  const domain = process.env.AUTH_COOKIE_DOMAIN;

  return {
    httpOnly,
    secure,
    sameSite: "lax" as const,
    path: "/",
    maxAge,
    ...(domain ? { domain } : {}),
  };
}

function setAuthCookiesOnResponse(
  response: NextResponse,
  accessToken: string,
  refreshToken: string,
) {
  response.cookies.set(
    ACCESS_TOKEN_COOKIE,
    accessToken,
    buildCookieOptions(ACCESS_TOKEN_MAX_AGE, true),
  );
  response.cookies.set(
    ACCESS_TOKEN_READABLE_COOKIE,
    accessToken,
    buildCookieOptions(ACCESS_TOKEN_MAX_AGE, false),
  );
  response.cookies.set(
    REFRESH_TOKEN_COOKIE,
    refreshToken,
    buildCookieOptions(REFRESH_TOKEN_MAX_AGE, true),
  );
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const forwardedProto = request.headers.get("x-forwarded-proto") ?? "https";
  const forwardedHost = request.headers.get("x-forwarded-host") ?? request.headers.get("host") ?? "";
  const requestOrigin = `${forwardedProto}://${forwardedHost}`;
  const callbackBaseUrl = resolveOAuthCallbackBaseUrl(requestOrigin);
  const appOrigin = resolveAppOrigin(requestOrigin);

  const accessToken = searchParams.get("access_token");
  const refreshToken = searchParams.get("refresh_token");
  const code = searchParams.get("code");
  const state = searchParams.get("state");
  const error = searchParams.get("error");

  if (error) {
    return NextResponse.redirect(
      new URL(`/login?error=${encodeURIComponent(error)}`, request.url),
    );
  }

  const redirectTarget = sanitizeRedirectPath(
    getRedirectFromState(state ?? undefined),
    DEFAULT_AUTH_REDIRECT,
  );

  if (code) {
    const provider: "google" | "facebook" = state?.startsWith("facebook")
      ? "facebook"
      : "google";

    const exchanged = await exchangeOAuthCode(provider, code, state, callbackBaseUrl);
    if (
      exchanged?.status === "success" &&
      exchanged.tokens?.access_token &&
      exchanged.tokens?.refresh_token
    ) {
      const response = NextResponse.redirect(new URL(redirectTarget, appOrigin));
      setAuthCookiesOnResponse(
        response,
        exchanged.tokens.access_token,
        exchanged.tokens.refresh_token,
      );
      return response;
    }

    return NextResponse.redirect(
      buildOAuthCallbackUrl(callbackBaseUrl, provider, code, state),
    );
  }

  if (accessToken && refreshToken) {
    const response = NextResponse.redirect(new URL(redirectTarget, appOrigin));
    setAuthCookiesOnResponse(response, accessToken, refreshToken);
    return response;
  }

  return NextResponse.redirect(new URL("/login?error=oauth_failed", request.url));
}
