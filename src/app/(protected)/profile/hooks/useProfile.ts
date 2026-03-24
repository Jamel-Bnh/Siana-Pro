"use client";

import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  names: string;
  avatar: string;
  phone: string;
  address: string;
  city: string;
  postal_code: string;
  role: { id: number; name: string };
}

interface MeResponse {
  status: string;
  user: UserProfile;
}

// Index signature added so TypeScript accepts this as Record<string, unknown>
interface UpdatePayload {
  names?: string;
  avatar?: string;
  phone?: string;
  address?: string;
  city?: string;
  postal_code?: string;
  [key: string]: unknown;
}

export type SaveStatus = "idle" | "saving" | "success" | "error";

export function useProfile() {
  const [profile, setProfile]       = useState<UserProfile | null>(null);
  const [loading, setLoading]       = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError]   = useState<string | null>(null);

  // ── GET /api/user/me ──────────────────────────────────────────────────
  useEffect(() => {
    let mounted = true;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoading(true);
    apiClient
      .get<MeResponse>("/api/user/me")
      .then((res) => { if (mounted) setProfile(res.data.user); })
      .catch(() => { if (mounted) setProfile(null); })
      .finally(() => { if (mounted) setLoading(false); });
    return () => { mounted = false; };
  }, []);

  // ── PATCH /api/user/me ────────────────────────────────────────────────
  const updateProfile = useCallback(async (payload: UpdatePayload) => {
    setSaveStatus("saving");
    setSaveError(null);
    try {
      const res = await apiClient.patch<MeResponse>("/api/user/me", { body: payload });
      setProfile(res.data.user);
      setSaveStatus("success");
      setTimeout(() => setSaveStatus("idle"), 2500);
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "message" in err
          ? String((err as { message: unknown }).message)
          : "Une erreur est survenue.";
      setSaveError(message);
      setSaveStatus("error");
    }
  }, []);

  // ── POST /api/upload/images (multipart) ───────────────────────────────
  const uploadAvatar = useCallback(
    async (file: File): Promise<string | null> => {
      const form = new FormData();
      form.append("images", file);
      try {
        const res = await apiClient.post<{
          data: { urls: string[]; count: number };
        }>("/api/user/upload/images", { body: form });
        return res.data.data.urls[0] ?? null;
      } catch {
        return null;
      }
    },
    []
  );

  return { profile, loading, saveStatus, saveError, updateProfile, uploadAvatar };
}
