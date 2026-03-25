"use client";

import { useCallback, useEffect, useState } from "react";
import { apiClient } from "@/lib/api-client";

export interface DistrictOption {
  id: number;
  name: string;
  code: string;
  delegations: Array<{
    id: number;
    name: string;
  }>;
}

export interface UserDelegation {
  id: number;
  name: string;
  district_id: number;
  district?: {
    id: number;
    name: string;
    code: string;
  };
}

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
  delegation_id?: number | null;
  delegation?: UserDelegation | null;
  role: { id: number; name: string };
}

interface MeResponse {
  status: string;
  user: UserProfile;
}

interface DistrictsResponse {
  status: string;
  data: DistrictOption[];
}

interface UnreadCountResponse {
  status: string;
  data: {
    unread_count: number;
  };
}

interface UpdatePayload {
  names?: string;
  avatar?: string;
  phone?: string;
  address?: string;
  postal_code?: string;
  delegation_id?: number;
  [key: string]: unknown;
}

export type SaveStatus = "idle" | "saving" | "success" | "error";

export function useProfile() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [districts, setDistricts] = useState<DistrictOption[]>([]);
  const [locationsLoading, setLocationsLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);

  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get<MeResponse>("/api/user/");
      setProfile(res.data.user);
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    let mounted = true;
    setLocationsLoading(true);
    apiClient
      .get<DistrictsResponse>("/api/public/districts")
      .then((res) => {
        if (mounted) setDistricts(res.data.data);
      })
      .catch(() => {
        if (mounted) setDistricts([]);
      })
      .finally(() => {
        if (mounted) setLocationsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    apiClient
      .get<UnreadCountResponse>("/api/notifications/unread-count")
      .then((res) => {
        if (mounted) setUnreadCount(res.data.data.unread_count ?? 0);
      })
      .catch(() => {
        if (mounted) setUnreadCount(0);
      });
    return () => {
      mounted = false;
    };
  }, []);

  const updateProfile = useCallback(async (payload: UpdatePayload) => {
    setSaveStatus("saving");
    setSaveError(null);
    try {
      const res = await apiClient.patch<MeResponse>("/api/user/", { body: payload });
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

  const uploadAvatar = useCallback(
    async (file: File): Promise<string | null> => {
      const form = new FormData();
      form.append("images", file);
      try {
        const res = await apiClient.post<{
          data: { urls: string[]; count: number };
        }>("/api/upload/images", { body: form });
        return res.data.data.urls[0] ?? null;
      } catch {
        return null;
      }
    },
    []
  );

  return {
    profile,
    loading,
    districts,
    locationsLoading,
    unreadCount,
    saveStatus,
    saveError,
    updateProfile,
    uploadAvatar,
    refetchProfile: fetchProfile,
  };
}
