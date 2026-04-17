"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { PartnerDashboardData, PartnerDashboardSummary, PartnerDashboardVerificationStatus } from "@/types/partner-dashboard";

type PartnerProfile = {
  id: number;
  partner_id: number;
  category_id: number;
  category?: {
    id: number;
    name: string;
  } | null;
  base_price: number;
  description: string;
  tags: string[];
  cover_image?: string;
  portfolio_images?: string[];
  intervention_zones?: string[];
  status: "active" | "inactive";
  experience_years?: number;
  insurance_provider?: string;
  identity_verified?: boolean;
  insurance_verified?: boolean;
};

type PartnerPricing = {
  id: number;
  partner_id?: number;
  type: "hour" | "m2" | "quote";
  amount: number;
  description: string;
};

type PartnerReview = {
  id: string;
  partner_id: number;
  client_id: number;
  rating: number;
  comment?: string;
  status: string;
  created_at: number;
  client?: {
    id: number;
    username: string;
  };
};

type CurrentUser = {
  id: number;
  username: string;
  names: string;
  avatar?: string;
};

type PartnerProfileResponse = {
  status: string;
  data: {
    profile: PartnerProfile | null;
    pricing: PartnerPricing[];
  };
};

type PartnerDashboardResponse = {
  status: string;
  data: PartnerDashboardData;
};

type CurrentUserResponse = {
  status: string;
  user: CurrentUser;
};

type ListResponse<T> = {
  status: string;
  data: T[];
};

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useArtisanProfil() {
  const [profile, setProfile] = useState<PartnerProfile | null>(null);
  const [pricing, setPricing] = useState<PartnerPricing[]>([]);
  const [viewer, setViewer] = useState<CurrentUser | null>(null);
  const [summary, setSummary] = useState<PartnerDashboardSummary | null>(null);
  const [verificationStatus, setVerificationStatus] = useState<PartnerDashboardVerificationStatus | "pending">("pending");
  const [reviews, setReviews] = useState<PartnerReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [profileResult, viewerResult, dashboardResult] = await Promise.allSettled([
        apiClient.get<PartnerProfileResponse>("/api/partner/profil"),
        apiClient.get<CurrentUserResponse>("/api/user/"),
        apiClient.get<PartnerDashboardResponse>("/api/partner/dashboard"),
      ]);

      let hadSuccess = false;
      let partnerId = 0;

      if (profileResult.status === "fulfilled") {
        hadSuccess = true;
        const nextProfile = profileResult.value.data.data?.profile ?? null;
        setProfile(nextProfile);
        setPricing(profileResult.value.data.data?.pricing ?? []);
        partnerId = nextProfile?.partner_id || 0;
      } else {
        setProfile(null);
        setPricing([]);
      }

      if (viewerResult.status === "fulfilled") {
        hadSuccess = true;
        const user = viewerResult.value.data.user ?? null;
        setViewer(user);
        if (!partnerId) {
          partnerId = user?.id || 0;
        }
      } else {
        setViewer(null);
      }

      if (dashboardResult.status === "fulfilled") {
        hadSuccess = true;
        setSummary(dashboardResult.value.data.data?.summary ?? null);
        setVerificationStatus(dashboardResult.value.data.data?.verification_status || "pending");
      } else {
        setSummary(null);
        setVerificationStatus("pending");
      }

      if (!hadSuccess) {
        throw new Error("Impossible de charger votre profil.");
      }

      if (partnerId > 0) {
        try {
          const reviewsResponse = await apiClient.get<ListResponse<PartnerReview>>(`/api/public/reviews/artisan/${partnerId}`);
          setReviews(reviewsResponse.data.data ?? []);
        } catch {
          setReviews([]);
        }
      } else {
        setReviews([]);
      }
    } catch (loadError) {
      setProfile(null);
      setPricing([]);
      setViewer(null);
      setSummary(null);
      setVerificationStatus("pending");
      setReviews([]);
      setError(toErrorMessage(loadError, "Impossible de charger votre profil."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const highlightedPrice = useMemo(() => {
    const hourly = pricing.find((item) => item.type === "hour");
    if (hourly && hourly.amount > 0) {
      return hourly.amount;
    }

    return profile?.base_price || 0;
  }, [pricing, profile?.base_price]);

  return {
    profile,
    pricing,
    highlightedPrice,
    viewer,
    summary,
    verificationStatus,
    reviews,
    loading,
    error,
    reload: load,
  };
}
