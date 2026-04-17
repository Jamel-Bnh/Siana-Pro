"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { ReservationOrder } from "@/types/orders";

type OrdersResponse = {
  status: string;
  data: ReservationOrder[];
};

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useArtisanHistorique() {
  const [orders, setOrders] = useState<ReservationOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<OrdersResponse>("/api/partner/historique");
      setOrders(response.data.data ?? []);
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
    loading,
    error,
    reload: load,
  };
}
