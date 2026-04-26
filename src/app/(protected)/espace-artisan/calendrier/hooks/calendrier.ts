"use client";

import { useQuery } from "@tanstack/react-query";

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

async function fetchUpcomingAppointments() {
  const response = await apiClient.get<OrdersResponse>(
    "/api/partner/calendrier",
  );

  return (response.data.data ?? [])
    .filter(
      (order) =>
        order.scheduled_at > 0 && order.scheduled_at >= Date.now() / 1000,
    )
    .filter(isAgreedAppointment)
    .sort((a, b) => a.scheduled_at - b.scheduled_at);
}

export function useArtisanCalendrier() {
  const {
    data: upcomingEvents = [],
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["artisan", "calendrier"],
    queryFn: fetchUpcomingAppointments,
    staleTime: 30 * 1000,
  });

  return {
    upcomingEvents,
    loading: isLoading,
    error: error
      ? toErrorMessage(error, "Impossible de charger le calendrier.")
      : null,
    reload: refetch,
  };
}
