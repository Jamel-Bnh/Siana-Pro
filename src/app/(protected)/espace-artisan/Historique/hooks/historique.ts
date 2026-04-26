"use client";

import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type { ReservationOrder } from "@/types/orders";

export type HistoriqueSummary = {
  total_earned_30d: number;
  earned_trend: number;
  completed_missions: number;
  success_rate: number;
  pending_amount: number;
  open_invoices_count: number;
};

type OrdersResponse = {
  status: string;
  data: {
    summary: HistoriqueSummary;
    history: ReservationOrder[];
  };
};

const DEFAULT_SUMMARY: HistoriqueSummary = {
  total_earned_30d: 0,
  earned_trend: 0,
  completed_missions: 0,
  success_rate: 100,
  pending_amount: 0,
  open_invoices_count: 0,
};

const QUERY_KEY = ["artisan-historique"] as const;

async function fetchHistorique() {
  const response = await apiClient.get<OrdersResponse>(
    "/api/partner/historique",
  );
  return response.data.data;
}

export function useArtisanHistorique() {
  const {
    data,
    isLoading: loading,
    error: queryError,
    refetch: reload,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchHistorique,
  });

  const historyRows = (data?.history ?? [])
    .filter(
      (order) =>
        order.status === "completed" ||
        order.status === "cancelled" ||
        order.quote_status === "rejected",
    )
    .sort((left, right) => right.updated_at - left.updated_at);

  return {
    historyRows,
    summary: data?.summary ?? DEFAULT_SUMMARY,
    loading,
    error: queryError
      ? ((queryError as Error).message ?? "Impossible de charger l'historique.")
      : null,
    reload,
  };
}
