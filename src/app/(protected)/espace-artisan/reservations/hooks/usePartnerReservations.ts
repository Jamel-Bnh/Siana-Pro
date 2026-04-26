"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type { ReservationOrder } from "@/types/orders";

type OrdersResponse = {
  status: string;
  data: ReservationOrder[];
};

const QUERY_KEY = ["partner-reservations"] as const;

async function fetchReservations(): Promise<ReservationOrder[]> {
  const response = await apiClient.get<OrdersResponse>("/api/partner/orders");
  return response.data.data ?? [];
}

export function usePartnerReservations() {
  const queryClient = useQueryClient();

  const {
    data: orders = [],
    isLoading: loading,
    error: queryError,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchReservations,
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({
      orderId,
      status,
    }: {
      orderId: number;
      status: ReservationOrder["status"];
    }) => {
      await apiClient.put(`/api/orders/${orderId}/status`, {
        body: { status },
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: QUERY_KEY });
    },
    onError: (error) => {
      throw new Error(
        (error as Error).message ?? "Impossible de changer le statut.",
      );
    },
  });

  const reservations = orders.filter(
    (order) =>
      order.flow_type === "reservation" || order.quote_status === "accepted",
  );

  return {
    reservations,
    loading,
    error: queryError
      ? ((queryError as Error).message ??
        "Impossible de charger les reservations.")
      : null,
    busyOrderId: updateStatusMutation.isPending
      ? (updateStatusMutation.variables?.orderId ?? null)
      : null,
    updateStatus: (orderId: number, status: ReservationOrder["status"]) =>
      updateStatusMutation.mutateAsync({ orderId, status }),
  };
}
