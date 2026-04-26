"use client";

import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type { PartnerDashboardData } from "@/types/partner-dashboard";

type PartnerDashboardResponse = {
  status: string;
  data: PartnerDashboardData;
};

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

async function fetchPartnerDashboard() {
  const response = await apiClient.get<PartnerDashboardResponse>(
    "/api/partner/dashboard",
  );

  return response.data.data ?? null;
}

export function usePartnerDashboard() {
  const {
    data: dashboard = null,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["artisan", "dashboard"],
    queryFn: fetchPartnerDashboard,
    staleTime: 30 * 1000,
  });

  return {
    dashboard,
    loading: isLoading,
    error: error
      ? getErrorMessage(
          error,
          "Impossible de charger le dashboard pour le moment.",
        )
      : null,
    reload: refetch,
  };
}
