"use server";

/* ──────────────────────────────────────────────
 * Auth Server Actions
 * Runs on the server — safely calls the Go API
 * and manages httpOnly cookies.
 * ────────────────────────────────────────────── */

import { redirect } from "next/navigation";

import {
  setAuthCookies,
  clearAuthCookies,
  getRefreshToken,
} from "@/lib/auth";
import {
  apiLogin,
  apiRegister,
  apiRefreshToken,
  apiLogout,
  apiGetGoogleOAuthUrl,
  apiGetFacebookOAuthUrl,
} from "@/lib/auth-api";
import type { ActionResult, SessionUser } from "@/types/auth";

// ── Login ───────────────────────────────────

export async function loginAction(
  identity: string,
  password: string,
): Promise<ActionResult<{ user?: SessionUser }>> {
  try {
    const { ok, data } = await apiLogin(identity, password);

    if (!ok || !data.tokens) {
      return {
        success: false,
        message: data.message || "Identifiants invalides",
      };
    }

    // Store tokens in httpOnly cookies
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
): Promise<ActionResult<{ user?: SessionUser }>> {
  try {
    const { ok, data } = await apiRegister(username, email, password);

    if (!ok) {
      return {
        success: false,
        message: data.message || "Erreur lors de l'inscription",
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

    const { ok, data } = await apiRefreshToken(refreshToken);

    if (!ok || !data.tokens) {
      await clearAuthCookies();
      return {
        success: false,
        message: data.message || "Session expirée",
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

export async function getGoogleOAuthUrlAction(): Promise<ActionResult<{ url: string }>> {
  try {
    const { ok, data } = await apiGetGoogleOAuthUrl();

    if (!ok || !data.url) {
      return { success: false, message: "Impossible d'obtenir l'URL Google" };
    }

    return { success: true, message: "OK", data: { url: data.url } };
  } catch {
    return { success: false, message: "Erreur serveur" };
  }
}

// ── Facebook OAuth ──────────────────────────

export async function getFacebookOAuthUrlAction(): Promise<ActionResult<{ url: string }>> {
  try {
    const { ok, data } = await apiGetFacebookOAuthUrl();

    if (!ok || !data.url) {
      return { success: false, message: "Impossible d'obtenir l'URL Facebook" };
    }

    return { success: true, message: "OK", data: { url: data.url } };
  } catch {
    return { success: false, message: "Erreur serveur" };
  }
}
