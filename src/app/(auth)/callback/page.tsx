/* ──────────────────────────────────────────────
 * OAuth Callback Page
 * Handles the redirect from Google/Facebook OAuth.
 * The provider redirects here with a `code`,
 * which is exchanged server-side for tokens.
 * ────────────────────────────────────────────── */

import { redirect } from "next/navigation";
import { headers } from "next/headers";

import { api } from "@/lib/constants";
import { sanitizeRedirectPath, setAuthCookies } from "@/lib/auth";
import { DEFAULT_AUTH_REDIRECT } from "@/lib/routes";

interface CallbackPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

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

function readFirstParam(value: string | string[] | undefined): string | undefined {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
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
  state: string | undefined,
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
  state?: string,
) {
  const callback = new URL(`${baseUrl.replace(/\/$/, "")}/api/auth/${provider}/callback`);
  callback.searchParams.set("code", code);
  if (state) {
    callback.searchParams.set("state", state);
  }

  return callback.toString();
}

export default async function OAuthCallbackPage({
  searchParams,
}: CallbackPageProps) {
  const params = await searchParams;
  const requestHeaders = await headers();
  const forwardedProto = requestHeaders.get("x-forwarded-proto") ?? "https";
  const forwardedHost = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "";
  const requestOrigin = `${forwardedProto}://${forwardedHost}`;
  const callbackBaseUrl = resolveOAuthCallbackBaseUrl(requestOrigin);

  const accessToken = readFirstParam(params.access_token);
  const refreshToken = readFirstParam(params.refresh_token);
  const code = readFirstParam(params.code);
  const state = readFirstParam(params.state);
  const error = readFirstParam(params.error);

  // If error from OAuth provider
  if (error) {
    redirect(`/login?error=${encodeURIComponent(error)}`);
  }

  const redirectTarget = sanitizeRedirectPath(
    getRedirectFromState(state),
    DEFAULT_AUTH_REDIRECT,
  );

  // Preferred flow: exchange code server-side, then set cookies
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
      await setAuthCookies(
        exchanged.tokens.access_token,
        exchanged.tokens.refresh_token,
      );
      redirect(redirectTarget);
    }

    // Fallback for environments where token exchange endpoint is not reachable
    // from Next server, but browser can still reach backend callback route.
    redirect(buildOAuthCallbackUrl(callbackBaseUrl, provider, code, state));
  }

  // Backwards-compat (legacy flow): tokens in URL
  if (accessToken && refreshToken) {
    await setAuthCookies(accessToken, refreshToken);
    redirect(redirectTarget);
  }

  // Fallback — missing tokens
  redirect("/login?error=oauth_failed");
}
