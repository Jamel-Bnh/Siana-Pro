"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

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

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useArtisanHistorique() {
  const [orders, setOrders] = useState<ReservationOrder[]>([]);
  const [summary, setSummary] = useState<HistoriqueSummary>({
    total_earned_30d: 0,
    earned_trend: 0,
    completed_missions: 0,
    success_rate: 100,
    pending_amount: 0,
    open_invoices_count: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<OrdersResponse>("/api/partner/historique");
      setOrders(response.data.data.history ?? []);
      setSummary(
        response.data.data.summary ?? {
          total_earned_30d: 0,
          earned_trend: 0,
          completed_missions: 0,
          success_rate: 100,
          pending_amount: 0,
          open_invoices_count: 0,
        },
      );
    } catch (loadError) {
      setOrders([]);
      setError(toErrorMessage(loadError, "Impossible de charger l'historique.")); 
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const historyRows = useMemo(() => {
    return orders
      .filter(
        (order) =>
          order.status === "completed" ||
          order.status === "cancelled" ||
          order.quote_status === "rejected",
      )
      .sort((left, right) => right.updated_at - left.updated_at);
  }, [orders]);

  return {
    historyRows,
    summary,
    loading,
    error,
    reload: load,
  };
}
