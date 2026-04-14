/* ──────────────────────────────────────────────
 * Auth Types — mirrors the Go Fiber backend
 * ────────────────────────────────────────────── */

// ── Request payloads ────────────────────────

export interface LoginRequest {
  identity: string; // email or phone
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
  referral_code?: string;
}

export interface RefreshRequest {
  refresh_token: string;
}

export interface LogoutRequest {
  refresh_token: string;
}

// ── Response payloads ───────────────────────

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}

export interface LoginResponse {
  message?: string;
  tokens: AuthTokens;
  user?: SessionUser;
}

export interface RegisterResponse {
  message?: string;
  user?: SessionUser;
}

export interface RefreshResponse {
  message?: string;
  tokens: AuthTokens;
}

export interface LogoutResponse {
  message?: string;
}

export interface OAuthUrlResponse {
  url: string;
}

// ── Session / User ──────────────────────────

export interface SessionUser {
  id: string | number;
  email: string;
  username?: string;
  names?: string;
  name?: string;
  fullName?: string;
  firstName?: string;
  lastName?: string;
  first_name?: string;
  last_name?: string;
  avatar?: string;
  image?: string;
  photo?: string;
  role?: string | { id?: number; name?: string };
  type?: string;
  userType?: string;
  referral_code?: string;
  referred_by_id?: number;
  wallet_balance?: number;
}

// ── Server action results ───────────────────

export interface ActionResult<T = undefined> {
  success: boolean;
  message: string;
  data?: T;
}
