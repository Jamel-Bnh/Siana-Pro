"use server";

import { redirect } from "next/navigation";

import { setAuthCookies, clearAuthCookies, getRefreshToken } from "@/lib/auth";
import {
  apiLogin,
  apiRegister,
  apiRefreshToken,
  apiLogout,
  apiGetGoogleOAuthUrl,
  apiGetFacebookOAuthUrl,
} from "@/lib/auth-api";
import type { ActionResult, SessionUser } from "@/types/auth";
async function verifyTurnstile(token: string): Promise<boolean> {
  if (process.env.NODE_ENV === "development") return true;

  const formData = new FormData();
  formData.append("secret", process.env.TURNSTILE_SECRET_KEY!);
  formData.append("response", token);
  const res = await fetch(
    "https://challenges.cloudflare.com/turnstile/v0/siteverify",
    { method: "POST", body: formData },
  );
  const data = await res.json();
  return Boolean(data.success);
}
// ── Login ───────────────────────────────────

export async function loginAction(
  identity: string,
  password: string,
  turnstileToken: string,
): Promise<ActionResult<{ user?: SessionUser }>> {
  try {
    const verified = await verifyTurnstile(turnstileToken);
    if (!verified) {
      return {
        success: false,
        message: "Vérification anti-bot échouée",
      };
    }

    const { ok, data, status } = await apiLogin(identity, password);

    if (!ok || !data?.tokens) {
      const networkMessage = status === 0 ? "API locale inaccessible" : null;

      return {
        success: false,
        message: networkMessage ?? data?.message ?? "Identifiants invalides",
      };
    }

    await setAuthCookies(data.tokens.access_token, data.tokens.refresh_token);

    return {
      success: true,
      message: "Connexion réussie",
      data: { user: data.user },
    };
  } catch {
    return {
      success: false,
      message: "Erreur de connexion au serveur",
    };
  }
}
// ── Register ────────────────────────────────

export async function registerAction(
  username: string,
  email: string,
  password: string,
  referralCode?: string,
): Promise<ActionResult<{ user?: SessionUser }>> {
  try {
    const { ok, data, status } = await apiRegister(
      username,
      email,
      password,
      referralCode,
    );

    if (!ok) {
      const networkMessage =
        status === 0
          ? "API locale inaccessible. Vérifie NEXT_PUBLIC_API_URL et que le backend tourne sur 127.0.0.1:5000."
          : null;

      return {
        success: false,
        message:
          networkMessage ?? data?.message ?? "Erreur lors de l'inscription",
      };
    }

    return {
      success: true,
      message: "Inscription réussie",
      data: { user: data.user },
    };
  } catch {
    return {
      success: false,
      message: "Erreur de connexion au serveur",
    };
  }
}

// ── Logout ──────────────────────────────────

export async function logoutAction(): Promise<ActionResult> {
  try {
    const refreshToken = await getRefreshToken();

    // Call the Go backend to invalidate the refresh token
    if (refreshToken) {
      await apiLogout(refreshToken);
    }
  } catch {
    // Even if the API call fails, we still clear local cookies
  }

  await clearAuthCookies();

  return { success: true, message: "Déconnexion réussie" };
}

// ── Logout + redirect (convenience) ─────────

export async function logoutAndRedirect(): Promise<never> {
  await logoutAction();
  redirect("/login");
}

// ── Refresh session ─────────────────────────

export async function refreshSessionAction(): Promise<ActionResult> {
  try {
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
      await clearAuthCookies();
      return { success: false, message: "Aucun refresh token" };
    }

    const { ok, data, status } = await apiRefreshToken(refreshToken);

    if (!ok || !data?.tokens) {
      await clearAuthCookies();
      const networkMessage = status === 0 ? "API locale inaccessible." : null;

      return {
        success: false,
        message: networkMessage ?? data?.message ?? "Session expirée",
      };
    }

    await setAuthCookies(data.tokens.access_token, data.tokens.refresh_token);

    return { success: true, message: "Session renouvelée" };
  } catch {
    await clearAuthCookies();
    return { success: false, message: "Erreur de renouvellement" };
  }
}

// ── Google OAuth ────────────────────────────

export async function getGoogleOAuthUrlAction(
  redirectTo?: string,
  referralCode?: string,
): Promise<ActionResult<{ url: string }>> {
  try {
    const { ok, data } = await apiGetGoogleOAuthUrl(redirectTo, referralCode);

    if (!ok || !data.url) {
      return { success: false, message: "Impossible d'obtenir l'URL Google" };
    }

    return { success: true, message: "OK", data: { url: data.url } };
  } catch {
    return { success: false, message: "Erreur serveur" };
  }
}

// ── Facebook OAuth ──────────────────────────

export async function getFacebookOAuthUrlAction(
  redirectTo?: string,
  referralCode?: string,
): Promise<ActionResult<{ url: string }>> {
  try {
    const { ok, data } = await apiGetFacebookOAuthUrl(redirectTo, referralCode);

    if (!ok || !data.url) {
      return { success: false, message: "Impossible d'obtenir l'URL Facebook" };
    }

    return { success: true, message: "OK", data: { url: data.url } };
  } catch {
    return { success: false, message: "Erreur serveur" };
  }
}
