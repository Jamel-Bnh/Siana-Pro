"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { ReservationOrder } from "@/types/orders";

type OrdersResponse = {
  status: string;
  data: ReservationOrder[];
};

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function usePartnerReservations() {
  const [orders, setOrders] = useState<ReservationOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyOrderId, setBusyOrderId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<OrdersResponse>("/api/partner/orders");
      setOrders(response.data.data ?? []);
    } catch (loadError) {
      setOrders([]);
      setError(getErrorMessage(loadError, "Impossible de charger les reservations."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const reservations = useMemo(() => {
    return orders.filter((order) => {
      if (order.flow_type === "reservation") {
        return true;
      }

      return order.quote_status === "accepted";
    });
  }, [orders]);

  const updateStatus = useCallback(
    async (orderId: number, status: ReservationOrder["status"]) => {
      setBusyOrderId(orderId);
      try {
        await apiClient.put(`/api/orders/${orderId}/status`, {
          body: { status },
        });
        await load();
      } catch (statusError) {
        throw new Error(getErrorMessage(statusError, "Impossible de changer le statut."));
      } finally {
        setBusyOrderId(null);
      }
    },
    [load],
  );

  return {
    reservations,
    loading,
    error,
    busyOrderId,
    updateStatus,
  };
}
