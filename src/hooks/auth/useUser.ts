"use client";

import { apiClient } from "@/lib/api-client";
import type { SessionUser } from "@/types/auth";
import { useState, useEffect, useCallback } from "react";

/**
 * Fetches the current user from the Go backend.
 * Since tokens are in httpOnly cookies (not accessible from JS),
 * we rely on the server action or a dedicated client endpoint.
 *
 * This hook calls the backend /api/user/ endpoint. The token
 * must be passed from server-side via props or context if needed.
 */
export function useUser(token: string | null) {
  const [user, setUser] = useState<SessionUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(async () => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const { data } = await apiClient.get<{ user: SessionUser }>(
        "/api/user/",
        { token },
      );
      setUser(data.user ?? null);
    } catch {
      setError("Impossible de récupérer l'utilisateur");
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return { user, loading, error, refetch: fetchUser };
}
