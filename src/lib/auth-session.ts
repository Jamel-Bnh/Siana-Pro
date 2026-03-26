import "server-only";

import { cache } from "react";

import { getAccessToken } from "@/lib/auth";
import { apiGetCurrentUser } from "@/lib/auth-api";
import type { SessionUser } from "@/types/auth";

export const getCurrentSessionUser = cache(async (): Promise<SessionUser | null> => {
  const accessToken = await getAccessToken();

  if (!accessToken) {
    return null;
  }

  try {
    const { ok, data } = await apiGetCurrentUser(accessToken);

    if (!ok || !data.user) {
      return null;
    }

    return data.user;
  } catch {
    return null;
  }
});
