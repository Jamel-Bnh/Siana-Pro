/* ──────────────────────────────────────────────
 * OAuth Callback Page
 * Handles the redirect from Google/Facebook OAuth.
 * The Go backend redirects here with tokens as
 * query params after successful OAuth.
 * ────────────────────────────────────────────── */

import { redirect } from "next/navigation";

import { setAuthCookies } from "@/lib/auth";
import { DEFAULT_AUTH_REDIRECT } from "@/lib/routes";

interface CallbackPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function OAuthCallbackPage({
  searchParams,
}: CallbackPageProps) {
  const params = await searchParams;

  const accessToken = params.access_token as string | undefined;
  const refreshToken = params.refresh_token as string | undefined;
  const error = params.error as string | undefined;

  // If error from OAuth provider
  if (error) {
    redirect(`/login?error=${encodeURIComponent(error)}`);
  }

  // If tokens are present, set cookies and redirect
  if (accessToken && refreshToken) {
    await setAuthCookies(accessToken, refreshToken);
    redirect(DEFAULT_AUTH_REDIRECT);
  }

  // Fallback — missing tokens
  redirect("/login?error=oauth_failed");
}
