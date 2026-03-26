import { NextResponse } from "next/server";

import {
  clearAuthCookies,
  getRefreshToken,
  setAuthCookies,
} from "@/lib/auth";
import { apiRefreshToken } from "@/lib/auth-api";

export async function POST() {
  try {
    const refreshToken = await getRefreshToken();

    if (!refreshToken) {
      await clearAuthCookies();
      return NextResponse.json(
        { message: "Missing refresh token" },
        { status: 401 },
      );
    }

    const { ok, data } = await apiRefreshToken(refreshToken);

    if (!ok || !data.tokens) {
      await clearAuthCookies();
      return NextResponse.json(
        { message: data.message || "Session expired" },
        { status: 401 },
      );
    }

    await setAuthCookies(data.tokens.access_token, data.tokens.refresh_token);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    await clearAuthCookies();
    return NextResponse.json(
      { message: "Refresh failed" },
      { status: 500 },
    );
  }
}