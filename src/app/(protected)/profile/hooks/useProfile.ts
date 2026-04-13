"use client";

import { useCallback, useEffect, useState } from "react";
import { useSetSessionUser } from "@/components/auth/SessionUserProvider";
import { apiClient } from "@/lib/api-client";
import type { SessionUser } from "@/types/auth";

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

interface UploadImagesResponse {
  status: string;
  data?: {
    urls?: string[];
  };
}

interface UpdatePayload {
  email?: string;
  names?: string;
  avatar?: string;
  phone?: string;
  address?: string;
  postal_code?: string;
  delegation_id?: number;
}

interface DistrictsApiResponse {
  status: string;
  data: DistrictOption[];
}

interface UnreadCountResponse {
  status: string;
  data: {
    unread_count: number;
  };
}

function splitFullName(names?: string) {
  const parts = (names ?? "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) {
    return { firstName: "", lastName: "" };
  }
  if (parts.length === 1) {
    return { firstName: parts[0], lastName: "" };
  }

  const [firstName, ...rest] = parts;
  return { firstName, lastName: rest.join(" ") };
}

function toSessionUserFromProfile(
  profile: UserProfile,
  previous: SessionUser | null,
): SessionUser {
  const { firstName, lastName } = splitFullName(profile.names);

  return {
    ...previous,
    id: String(profile.id),
    email: profile.email || previous?.email || "",
    username: profile.username || previous?.username,
    names: profile.names || previous?.names,
    name: profile.names || previous?.name,
    fullName: profile.names || previous?.fullName,
    firstName: firstName || previous?.firstName,
    lastName: lastName || previous?.lastName,
    first_name: firstName || previous?.first_name,
    last_name: lastName || previous?.last_name,
    avatar: profile.avatar || previous?.avatar,
    image: profile.avatar || previous?.image,
    photo: profile.avatar || previous?.photo,
    role: profile.role?.name || previous?.role,
  };
}

function getErrorMessage(error: unknown, fallback: string): string {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message: unknown }).message);
  }

  return fallback;
}

//Hook

export function useProfile() {
  const setSessionUser = useSetSessionUser();
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [districts, setDistricts] = useState<DistrictOption[]>([]);
  const [locationsLoading, setLocationsLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  //Fetch profile
  const fetchProfile = useCallback(async () => {
    setLoading(true);
    try {
      const res = await apiClient.get<MeResponse>("/api/user/");
      setProfile(res.data.user);
      if (setSessionUser) {
        setSessionUser((previous) =>
          toSessionUserFromProfile(res.data.user, previous),
        );
      }
    } catch {
      setProfile(null);
    } finally {
      setLoading(false);
    }
  }, [setSessionUser]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  useEffect(() => {
    let mounted = true;

    apiClient
      .get<UnreadCountResponse>("/api/notifications/unread-count")
      .then((res) => {
        if (!mounted) {
          return;
        }
        setUnreadCount(Number(res.data.data?.unread_count ?? 0));
      })
      .catch(() => {
        if (!mounted) {
          return;
        }
        setUnreadCount(0);
      });

    return () => {
      mounted = false;
    };
  }, []);

  //Fetch districts (Gouvernorat -> Delegation tree)
  //Uses /api/public/districts if available, otherwise falls back gracefully
  useEffect(() => {
    let mounted = true;
    setLocationsLoading(true);
    apiClient
      .get<DistrictsApiResponse>("/api/public/districts")
      .then((res) => {
        if (mounted) setDistricts(res.data.data ?? []);
      })
      .catch(() => {
        // Endpoint may not exist yet - degrade gracefully
        if (mounted) setDistricts([]);
      })
      .finally(() => {
        if (mounted) setLocationsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  //PATCH /api/user/
  const updateProfile = useCallback(async (payload: UpdatePayload): Promise<UserProfile> => {
    setSaveStatus("saving");
    setSaveError(null);
    try {
      const res = await apiClient.patch<MeResponse>("/api/user/", {
        body: payload as Record<string, unknown>,
      });
      setProfile(res.data.user);
      if (setSessionUser) {
        setSessionUser((previous) =>
          toSessionUserFromProfile(res.data.user, previous),
        );
      }
      setSaveStatus("success");
      setTimeout(() => setSaveStatus("idle"), 2500);
      return res.data.user;
    } catch (err: unknown) {
      const message = getErrorMessage(err, "Une erreur est survenue.");
      setSaveError(message);
      setSaveStatus("error");
      throw new Error(message);
    }
  }, [setSessionUser]);

  //POST /api/upload/images then PATCH /api/user/
  const uploadAvatar = useCallback(async (file: File): Promise<void> => {
    const formData = new FormData();
    formData.append("images", file);

    try {
      const res = await apiClient.post<UploadImagesResponse>("/api/upload/images", {
        body: formData,
      });
      const avatarUrl = res.data?.data?.urls?.[0];
      if (!avatarUrl) {
        throw new Error("Le serveur n'a renvoye aucune URL d'image.");
      }
      await updateProfile({ avatar: avatarUrl });
    } catch (error) {
      throw new Error(
        getErrorMessage(error, "Echec du telechargement de l'image."),
      );
    }
  }, [updateProfile]);

  const removeAvatar = useCallback(async (): Promise<void> => {
    await updateProfile({ avatar: "" });
  }, [updateProfile]);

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
    removeAvatar,
    refetchProfile: fetchProfile,
  };
}
