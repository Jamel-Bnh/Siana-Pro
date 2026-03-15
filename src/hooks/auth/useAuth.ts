"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";

import {
  loginAction,
  registerAction,
  logoutAction,
  refreshSessionAction,
  getGoogleOAuthUrlAction,
  getFacebookOAuthUrlAction,
} from "@/app/(auth)/actions";
import type { ActionResult, SessionUser } from "@/types/auth";

export function useAuth() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const login = useCallback(
    async (
      identity: string,
      password: string,
      redirectTo = "/dashboard",
    ): Promise<ActionResult<{ user?: SessionUser }>> => {
      setLoading(true);
      setError(null);

      try {
        const result = await loginAction(identity, password);

        if (!result.success) {
          setError(result.message);
          return result;
        }

        router.push(redirectTo);
        router.refresh();
        return result;
      } catch {
        const message = "Erreur de connexion au serveur";
        setError(message);
        return { success: false, message };
      } finally {
        setLoading(false);
      }
    },
    [router],
  );

  const register = useCallback(
    async (
      username: string,
      email: string,
      password: string,
    ): Promise<ActionResult<{ user?: SessionUser }>> => {
      setLoading(true);
      setError(null);

      try {
        const result = await registerAction(username, email, password);

        if (!result.success) {
          setError(result.message);
          return result;
        }

        return result;
      } catch {
        const message = "Erreur de connexion au serveur";
        setError(message);
        return { success: false, message };
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const logout = useCallback(async (): Promise<void> => {
    setLoading(true);
    try {
      await logoutAction();
      router.push("/login");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }, [router]);

  const refreshSession = useCallback(async (): Promise<ActionResult> => {
    try {
      return await refreshSessionAction();
    } catch {
      return { success: false, message: "Erreur de renouvellement" };
    }
  }, []);

  const signInWithGoogle = useCallback(
    async (redirectTo?: string): Promise<void> => {
      setLoading(true);
      try {
        const result = await getGoogleOAuthUrlAction(redirectTo);
        if (result.success && result.data?.url) {
          window.location.href = result.data.url;
        } else {
          setError(result.message);
        }
      } catch {
        setError("Erreur serveur");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const signInWithFacebook = useCallback(
    async (redirectTo?: string): Promise<void> => {
      setLoading(true);
      try {
        const result = await getFacebookOAuthUrlAction(redirectTo);
        if (result.success && result.data?.url) {
          window.location.href = result.data.url;
        } else {
          setError(result.message);
        }
      } catch {
        setError("Erreur serveur");
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return {
    loading,
    error,
    clearError,
    login,
    register,
    logout,
    refreshSession,
    signInWithGoogle,
    signInWithFacebook,
  };
}
