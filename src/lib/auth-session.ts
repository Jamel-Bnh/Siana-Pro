import "server-only";

import { cache } from "react";

import {
  clearAuthCookies,
  getAccessToken,
  getRefreshToken,
  setAuthCookies,
} from "@/lib/auth";
import { apiGetCurrentUser, apiRefreshToken } from "@/lib/auth-api";
import type { SessionUser } from "@/types/auth";

async function getUserFromAccessToken(
  accessToken: string,
): Promise<SessionUser | null> {
  try {
    const { ok, data } = await apiGetCurrentUser(accessToken);

    if (!ok || !data.user) {
      return null;
    }

    return data.user;
  } catch {
    return null;
  }
}

export const getCurrentSessionUser = cache(async (): Promise<SessionUser | null> => {
  const accessToken = await getAccessToken();

  if (accessToken) {
    const user = await getUserFromAccessToken(accessToken);

    if (user) {
      return user;
    }
  }

  try {
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
      if (accessToken) {
        await clearAuthCookies();
      }

      return null;
    }

    const { ok, data } = await apiRefreshToken(refreshToken);

    if (!ok || !data.tokens) {
      await clearAuthCookies();
      return null;
    }

    await setAuthCookies(data.tokens.access_token, data.tokens.refresh_token);

    return await getUserFromAccessToken(data.tokens.access_token);
  } catch {
    await clearAuthCookies();
    return null;
  }
});
