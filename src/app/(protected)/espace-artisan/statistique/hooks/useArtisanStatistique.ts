"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
type StatistiqueResponse = {
  status: string;
  data: {
    total_orders: number;
    completed_orders: number;
    total_revenue: number;
    completion_rate: number;
    performance_score: number;
    urgent_missions: number;
  };
};

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useArtisanStatistique() {
  const [stats, setStats] = useState<StatistiqueResponse["data"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<StatistiqueResponse>("/api/partner/statistique");

      setStats(response.data.data ?? null);
    } catch (loadError) {
      setStats(null);
      setError(toErrorMessage(loadError, "Impossible de charger les statistiques."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const metrics = useMemo(() => {
    return {
      totalOrders: stats?.total_orders || 0,
      completedOrders: stats?.completed_orders || 0,
      totalRevenue: stats?.total_revenue || 0,
      completionRate: Math.round(stats?.completion_rate || 0),
      urgentMissions: stats?.urgent_missions || 0,
      performanceScore: stats?.performance_score || 0,
    };
  }, [stats]);

  return {
    metrics,
    loading,
    error,
    reload: load,
  };
}
