"use client";

import { useQuery } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type { ReservationOrder } from "@/types/orders";

type OrdersResponse = {
  status: string;
  data: {
    available_balance: number;
    pending_balance: number;
    transactions: ReservationOrder[];
  };
};

const QUERY_KEY = ["artisan-portfeuil"] as const;

async function fetchPortfeuil() {
  const response = await apiClient.get<OrdersResponse>(
    "/api/partner/portfeuil",
  );
  return response.data.data;
}

export function useArtisanPortfeuil() {
  const {
    data,
    isLoading: loading,
    error: queryError,
    refetch: reload,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchPortfeuil,
  });

  return {
    wallet: {
      available: data?.available_balance ?? 0,
      waiting: data?.pending_balance ?? 0,
      transactions: data?.transactions ?? [],
    },
    loading,
    error: queryError
      ? ((queryError as Error).message ?? "Impossible de charger le portfeuil.")
      : null,
    reload,
  };
}
