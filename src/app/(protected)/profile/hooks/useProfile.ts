"use client";

import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";

// ── Types ─────────────────────────────────────────────────────────────────────

export interface DelegationOption {
  id: number;
  name: string;
}

export interface DistrictOption {
  id: number;
  name: string;
  delegations: DelegationOption[];
}

export interface UserProfile {
  id: number;
  username: string;
  email: string;
  names: string;
  avatar: string;
  role: { id: number; name: string };
  // Extended fields — present once you add them to your Go User model
  phone?: string;
  address?: string;
  postal_code?: string;
  delegation_id?: number;
  delegation?: {
    id: number;
    name: string;
    district?: { id: number; name: string };
  };
}

export type SaveStatus = "idle" | "saving" | "success" | "error";

interface MeResponse {
  status: string;
  user: UserProfile;
}

interface UpdatePayload {
  names?: string;
  avatar?: string;
  // Add these to your Go UpdateInput struct when ready:
  phone?: string;
  address?: string;
  postal_code?: string;
  delegation_id?: number;
}

interface DistrictsApiResponse {
  status: string;
  data: DistrictOption[];
}

// ── Hook ──────────────────────────────────────────────────────────────────────

export function useProfile() {
  const [profile,          setProfile]          = useState<UserProfile | null>(null);
  const [loading,          setLoading]          = useState(true);
  const [saveStatus,       setSaveStatus]       = useState<SaveStatus>("idle");
  const [saveError,        setSaveError]        = useState<string | null>(null);
  const [districts,        setDistricts]        = useState<DistrictOption[]>([]);
  const [locationsLoading, setLocationsLoading] = useState(true);
  // TODO: replace with real notifications endpoint when ready
  const [unreadCount] = useState(2);

  // ── Fetch profile ──────────────────────────────────────────────────────────
  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get<MeResponse>("/api/user/me");
      setProfile(res.data.user);
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  // ── Fetch districts (Gouvernorat → Delegation tree) ────────────────────────
  // Uses /api/public/districts if available, otherwise falls back gracefully
  useEffect(() => {
    let mounted = true;
    setLocationsLoading(true);
    apiClient
      .get<DistrictsApiResponse>("/api/public/districts")
      .then((res) => {
        if (mounted) setDistricts(res.data.data ?? []);
      })
      .catch(() => {
        // Endpoint may not exist yet — degrade gracefully
        if (mounted) setDistricts([]);
      })
      .finally(() => {
        if (mounted) setLocationsLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  // ── PATCH /api/user/me ─────────────────────────────────────────────────────
  const updateProfile = useCallback(async (payload: UpdatePayload) => {
    setSaveStatus("saving");
    setSaveError(null);
    try {
      const res = await apiClient.patch<MeResponse>("/api/user/me", { body: payload as Record<string, unknown> });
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

  // ── POST /api/user/upload/images ───────────────────────────────────────────
  const uploadAvatar = useCallback(async (file: File): Promise<string | null> => {
    const form = new FormData();
    form.append("images", file);
    try {
      const res = await apiClient.post<{ data: { urls: string[] } }>(
        "/api/user/upload/images",
        { body: form }
      );
      return res.data.data.urls[0] ?? null;
    } catch {
      return null;
    }
  }, []);

  return {
    profile,
    loading,
    saveStatus,
    saveError,
    districts,
    locationsLoading,
    unreadCount,
    updateProfile,
    uploadAvatar,
    refetchProfile: fetchProfile,
  };
}