"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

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

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useArtisanPortfeuil() {
  const [walletData, setWalletData] = useState<OrdersResponse["data"] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<OrdersResponse>("/api/partner/portfeuil");
      setWalletData(response.data.data ?? null);
    } catch (loadError) {
      setWalletData(null);
      setError(toErrorMessage(loadError, "Impossible de charger le portfeuil."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const wallet = useMemo(() => {
    return {
      available: walletData?.available_balance || 0,
      waiting: walletData?.pending_balance || 0,
      transactions: walletData?.transactions || [],
    };
  }, [walletData]);

  return {
    wallet,
    loading,
    error,
    reload: load,
  };
}
