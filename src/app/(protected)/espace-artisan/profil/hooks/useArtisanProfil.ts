"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";

type PartnerProfile = {
  category_id: number;
  base_price: number;
  description: string;
  tags: string[];
  status: "active" | "inactive";
  experience_years?: number;
  insurance_provider?: string;
};

type PartnerPricing = {
  id: number;
  type: "hour" | "m2" | "quote";
  amount: number;
  description: string;
};

type PartnerProfileResponse = {
  status: string;
  data: {
    profile: PartnerProfile | null;
    pricing: PartnerPricing[];
  };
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
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<PartnerProfileResponse>("/api/partner/profil");

      setProfile(response.data.data?.profile ?? null);
      setPricing(response.data.data?.pricing ?? []);
    } catch (loadError) {
      setProfile(null);
      setPricing([]);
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
    loading,
    error,
    reload: load,
  };
}
