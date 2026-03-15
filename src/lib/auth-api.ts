
import { apiClient, type ApiClientError } from "@/lib/api-client";
import type {
  AuthTokens,
  LoginResponse,
  LogoutResponse,
  OAuthUrlResponse,
  RefreshResponse,
  RegisterResponse,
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
): Promise<{ ok: boolean; status: number; data: RegisterResponse }> {
  return safeRequest(() =>
    apiClient.post<RegisterResponse>("/api/auth/register", {
      body: { username, email, password },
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
): Promise<{
  ok: boolean;
  data: OAuthUrlResponse;
}> {
  return safeRequest(() =>
    apiClient.get<OAuthUrlResponse>("/api/auth/google", {
      params: redirectTo ? { redirect: redirectTo } : undefined,
    }),
  );
}

export async function apiGetFacebookOAuthUrl(
  redirectTo?: string,
): Promise<{
  ok: boolean;
  data: OAuthUrlResponse;
}> {
  return safeRequest(() =>
    apiClient.get<OAuthUrlResponse>("/api/auth/facebook", {
      params: redirectTo ? { redirect: redirectTo } : undefined,
    }),
  );
}

// ── authenticated requests helper ───────────

export async function apiAuthFetch<T>(
  path: string,
  accessToken: string,
): Promise<{ ok: boolean; status: number; data: T }> {
  return safeRequest(() =>
    apiClient.get<T>(path, { token: accessToken }),
  );
}

// ── get current user ────────────────────────

export async function apiGetCurrentUser(
  accessToken: string,
): Promise<{
  ok: boolean;
  status: number;
  data: { user?: { id: string; email: string; username?: string; avatar?: string; role?: string } };
}> {
  return apiAuthFetch("/api/user/", accessToken);
}

// ── re-export tokens type for convenience ───

export type { AuthTokens };
