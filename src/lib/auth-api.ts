import { apiClient, type ApiClientError } from "@/lib/api-client";
import type {
  AuthTokens,
  LoginResponse,
  LogoutResponse,
  OAuthUrlResponse,
  RefreshResponse,
  RegisterResponse,
  SessionUser,
} from "@/types/auth";

// ── helpers ─────────────────────────────────

async function safeRequest<T>(
  fn: () => Promise<{ data: T; status: number }>,
): Promise<{ ok: boolean; status: number; data: T }> {
  try {
    const result = await fn();
    return { ok: true, status: result.status, data: result.data };
  } catch (err: unknown) {
    const error = err as ApiClientError;
    if (error?.apiClientError) {
      return { ok: false, status: error.status, data: error.data as T };
    }
    throw err;
  }
}

// ── public auth endpoints ───────────────────

export async function apiLogin(
  identity: string,
  password: string,
): Promise<{ ok: boolean; status: number; data: LoginResponse }> {
  return safeRequest(() =>
    apiClient.post<LoginResponse>("/api/auth/login", {
      body: { identity, password },
    }),
  );
}

export async function apiRegister(
  username: string,
  email: string,
  password: string,
  referralCode?: string,
): Promise<{ ok: boolean; status: number; data: RegisterResponse }> {
  const normalizedReferralCode = referralCode?.trim();

  return safeRequest(() =>
    apiClient.post<RegisterResponse>("/api/auth/register", {
      body: {
        username,
        email,
        password,
        ...(normalizedReferralCode
          ? { referral_code: normalizedReferralCode }
          : {}),
      },
    }),
  );
}

export async function apiRefreshToken(
  refreshToken: string,
): Promise<{ ok: boolean; status: number; data: RefreshResponse }> {
  return safeRequest(() =>
    apiClient.post<RefreshResponse>("/api/auth/refresh", {
      body: { refresh_token: refreshToken },
    }),
  );
}

export async function apiLogout(
  refreshToken: string,
): Promise<{ ok: boolean; status: number; data: LogoutResponse }> {
  return safeRequest(() =>
    apiClient.post<LogoutResponse>("/api/auth/logout", {
      body: { refresh_token: refreshToken },
    }),
  );
}

// ── OAuth endpoints ─────────────────────────

export async function apiGetGoogleOAuthUrl(
  redirectTo?: string,
  referralCode?: string,
): Promise<{
  ok: boolean;
  data: OAuthUrlResponse;
}> {
  const params: Record<string, string> = {};

  if (redirectTo) {
    params.redirect = redirectTo;
  }

  const normalizedReferralCode = referralCode?.trim();
  if (normalizedReferralCode) {
    params.referral_code = normalizedReferralCode;
  }

  return safeRequest(() =>
    apiClient.get<OAuthUrlResponse>("/api/auth/google", {
      params: Object.keys(params).length ? params : undefined,
    }),
  );
}

export async function apiGetFacebookOAuthUrl(
  redirectTo?: string,
  referralCode?: string,
): Promise<{
  ok: boolean;
  data: OAuthUrlResponse;
}> {
  const params: Record<string, string> = {};

  if (redirectTo) {
    params.redirect = redirectTo;
  }

  const normalizedReferralCode = referralCode?.trim();
  if (normalizedReferralCode) {
    params.referral_code = normalizedReferralCode;
  }

  return safeRequest(() =>
    apiClient.get<OAuthUrlResponse>("/api/auth/facebook", {
      params: Object.keys(params).length ? params : undefined,
    }),
  );
}

export async function apiForgotPassword(
  email: string,
): Promise<{ ok: boolean; status: number; data: unknown }> {
  return safeRequest(() =>
    apiClient.post<Record<string, unknown>>("/api/auth/forgot-password", {
      body: { email },
    }),
  );
}

export async function apiResetPassword(
  token: string,
  password: string,
): Promise<{ ok: boolean; status: number; data: unknown }> {
  return safeRequest(() =>
    apiClient.post<Record<string, unknown>>("/api/auth/reset-password", {
      body: { token, password },
    }),
  );
}

// ── authenticated requests helper ───────────

export async function apiAuthFetch<T>(
  path: string,
  accessToken: string,
): Promise<{ ok: boolean; status: number; data: T }> {
  return safeRequest(() => apiClient.get<T>(path, { token: accessToken }));
}

// ── get current user ────────────────────────

export async function apiGetCurrentUser(accessToken: string): Promise<{
  ok: boolean;
  status: number;
  data: { user?: SessionUser };
}> {
  return apiAuthFetch("/api/user/", accessToken);
}

// ── re-export tokens type for convenience ───

export type { AuthTokens };
