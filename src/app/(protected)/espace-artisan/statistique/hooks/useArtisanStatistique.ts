"use client";

import { useCallback, useEffect, useState } from "react";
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

export function useArtisanStatistique() {
  const [data, setData] = useState<StatistiqueResponseData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<any>("/api/partner/statistique");
      setData(response.data.data);
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Erreur lors du chargement des statistiques",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return {
    data,
    loading,
    error,
    reload: load,
  };
}
