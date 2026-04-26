"use client";

import { useQueryClient, useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";

export type ChartData = {
  label: string;
  value: number;
};

export type TopService = {
  name: string;
  percentage: number;
  revenue: number;
};

export type StatistiqueSummary = {
  annual_revenue: number;
  annual_goal: number;
  annual_progress: number;
  monthly_revenue: number;
  monthly_growth: number;
  global_rating: number;
  reviews_count: number;
};

export type StatistiquePerformance = {
  response_time: string;
  retention_rate: number;
  satisfaction_rate: number;
};

export type StatistiqueResponseData = {
  summary: StatistiqueSummary;
  chart: ChartData[];
  performance: StatistiquePerformance;
  top_services: TopService[];
};

type StatistiqueApiResponse = {
  status: string;
  data: StatistiqueResponseData;
};

export const artisanStatistiqueKeys = {
  all: ["artisanStatistique"] as const,
  detail: () => [...artisanStatistiqueKeys.all, "detail"] as const,
};

export function useArtisanStatistique() {
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: artisanStatistiqueKeys.detail(),
    queryFn: () =>
      apiClient.get<StatistiqueApiResponse>("/api/partner/statistique"),
    select: (res) => res.data.data,
  });

  const reload = () => {
    void queryClient.invalidateQueries({
      queryKey: artisanStatistiqueKeys.all,
    });
  };

  return {
    data: query.data ?? null,
    loading: query.isLoading,
    error: query.isError
      ? query.error instanceof Error
        ? query.error.message
        : "Erreur lors du chargement des statistiques"
      : null,
    reload,
  };
}
