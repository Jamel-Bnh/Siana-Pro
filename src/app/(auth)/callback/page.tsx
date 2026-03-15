/* ──────────────────────────────────────────────
 * OAuth Callback Page
 * Handles the redirect from Google/Facebook OAuth.
 * The provider redirects here with a `code`,
 * which is exchanged server-side for tokens.
 * ────────────────────────────────────────────── */

import { redirect } from "next/navigation";

import { apiClient } from "@/lib/api-client";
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

export default async function OAuthCallbackPage({
  searchParams,
}: CallbackPageProps) {
  const params = await searchParams;

  const accessToken = params.access_token as string | undefined;
  const refreshToken = params.refresh_token as string | undefined;
  const code = params.code as string | undefined;
  const state = params.state as string | undefined;
  const error = params.error as string | undefined;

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
    const provider = state?.startsWith("facebook") ? "facebook" : "google";
    try {
      const res = await apiClient.post<{
        status: string;
        tokens?: { access_token: string; refresh_token: string };
      }>(`/api/auth/${provider}/callback`, { body: { code } });

      const { status, tokens } = res.data;
      if (status === "success" && tokens?.access_token && tokens?.refresh_token) {
        await setAuthCookies(tokens.access_token, tokens.refresh_token);
        redirect(redirectTarget);
      }
    } catch {
      redirect("/login?error=oauth_failed");
    }
  }

  // Backwards-compat (legacy flow): tokens in URL
  if (accessToken && refreshToken) {
    await setAuthCookies(accessToken, refreshToken);
    redirect(redirectTarget);
  }

  // Fallback — missing tokens
  redirect("/login?error=oauth_failed");
}
