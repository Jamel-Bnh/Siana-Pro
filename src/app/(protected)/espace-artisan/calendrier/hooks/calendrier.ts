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

function isAgreedAppointment(order: ReservationOrder) {
  if (order.status === "cancelled") {
    return false;
  }

  if (order.flow_type === "quote") {
    return (
      order.quote_status === "accepted" ||
      order.status === "confirmed" ||
      order.status === "in_progress"
    );
  }

  return order.status === "confirmed" || order.status === "in_progress";
}

export function useArtisanCalendrier() {
  const [orders, setOrders] = useState<ReservationOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<OrdersResponse>("/api/partner/calendrier");
      setOrders(response.data.data ?? []);
    } catch (loadError) {
      setOrders([]);
      setError(toErrorMessage(loadError, "Impossible de charger le calendrier."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const upcomingEvents = useMemo(() => {
    const now = Date.now() / 1000;
    return orders
      .filter((order) => order.scheduled_at > 0 && order.scheduled_at >= now)
      .filter((order) => isAgreedAppointment(order))
      .sort((a, b) => a.scheduled_at - b.scheduled_at);
  }, [orders]);

  return {
    upcomingEvents,
    loading,
    error,
    reload: load,
  };
}
