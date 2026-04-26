"use client";

import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type {
  PartnerDashboardData,
  PartnerDashboardSummary,
  PartnerDashboardVerificationStatus,
} from "@/types/partner-dashboard";

type PartnerProfile = {
  id: number;
  partner_id: number;
  category_id: number;
  category?: { id: number; name: string } | null;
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
  client?: { id: number; username: string };
};

type CurrentUser = {
  id: number;
  username: string;
  names: string;
  avatar?: string;
};

type ProfilData = {
  profile: PartnerProfile | null;
  pricing: PartnerPricing[];
  viewer: CurrentUser | null;
  summary: PartnerDashboardSummary | null;
  verificationStatus: PartnerDashboardVerificationStatus | "pending";
  reviews: PartnerReview[];
};

const QUERY_KEY = ["artisan-profil"] as const;

async function fetchProfil(): Promise<ProfilData> {
  const [profileResult, viewerResult, dashboardResult] =
    await Promise.allSettled([
      apiClient.get<{
        status: string;
        data: { profile: PartnerProfile | null; pricing: PartnerPricing[] };
      }>("/api/partner/profil"),
      apiClient.get<{ status: string; user: CurrentUser }>("/api/user/"),
      apiClient.get<{ status: string; data: PartnerDashboardData }>(
        "/api/partner/dashboard",
      ),
    ]);

  const hadSuccess =
    profileResult.status === "fulfilled" ||
    viewerResult.status === "fulfilled" ||
    dashboardResult.status === "fulfilled";

  if (!hadSuccess) {
    throw new Error("Impossible de charger votre profil.");
  }

  const profile =
    profileResult.status === "fulfilled"
      ? (profileResult.value.data.data?.profile ?? null)
      : null;

  const pricing =
    profileResult.status === "fulfilled"
      ? (profileResult.value.data.data?.pricing ?? [])
      : [];

  const viewer =
    viewerResult.status === "fulfilled"
      ? (viewerResult.value.data.user ?? null)
      : null;

  const summary =
    dashboardResult.status === "fulfilled"
      ? (dashboardResult.value.data.data?.summary ?? null)
      : null;

  const verificationStatus =
    dashboardResult.status === "fulfilled"
      ? (dashboardResult.value.data.data?.verification_status ?? "pending")
      : "pending";

  const partnerId = profile?.partner_id || viewer?.id || 0;

  let reviews: PartnerReview[] = [];
  if (partnerId > 0) {
    try {
      const res = await apiClient.get<{
        status: string;
        data: PartnerReview[];
      }>(`/api/public/reviews/artisan/${partnerId}`);
      reviews = res.data.data ?? [];
    } catch {
      reviews = [];
    }
  }

  return { profile, pricing, viewer, summary, verificationStatus, reviews };
}

export function useArtisanProfil() {
  const {
    data,
    isLoading: loading,
    error: queryError,
    refetch: reload,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchProfil,
  });

  const pricing = data?.pricing ?? [];
  const profile = data?.profile ?? null;

  const hourly = pricing.find((item) => item.type === "hour");
  const highlightedPrice =
    hourly && hourly.amount > 0 ? hourly.amount : (profile?.base_price ?? 0);

  return {
    profile,
    pricing,
    highlightedPrice,
    viewer: data?.viewer ?? null,
    summary: data?.summary ?? null,
    verificationStatus: data?.verificationStatus ?? "pending",
    reviews: data?.reviews ?? [],
    loading,
    error: queryError
      ? ((queryError as Error).message ?? "Impossible de charger votre profil.")
      : null,
    reload,
  };
}
