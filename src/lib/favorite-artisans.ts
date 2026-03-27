import { apiClient } from "@/lib/api-client";

function getErrorStatus(error: unknown): number | null {
  if (error && typeof error === "object" && "status" in error) {
    const status = (error as { status?: unknown }).status;
    return typeof status === "number" ? status : null;
  }
  return null;
}

export async function setArtisanFavorite(partnerId: number, nextValue: boolean) {
  const endpoint = `/api/favorites/artisans/${partnerId}`;

  if (nextValue) {
    await apiClient.post(endpoint, { body: {} });
    return;
  }

  await apiClient.delete(endpoint);
}

export function isFavoriteAuthError(error: unknown): boolean {
  const status = getErrorStatus(error);
  return status === 400 || status === 401;
}

export function redirectToLoginWithReturn(returnTo?: string) {
  if (typeof window === "undefined") {
    return;
  }

  const nextPath = returnTo || `${window.location.pathname}${window.location.search}`;
  window.location.href = `/login?redirect=${encodeURIComponent(nextPath)}`;
}
