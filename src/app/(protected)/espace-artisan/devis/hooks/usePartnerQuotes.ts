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

export function usePartnerQuotes() {
  const [quotes, setQuotes] = useState<ReservationOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyQuoteId, setBusyQuoteId] = useState<number | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await apiClient.get<OrdersResponse>("/api/partner/orders", {
        params: { flow_type: "quote" },
      });
      setQuotes(response.data.data ?? []);
    } catch (loadError) {
      setQuotes([]);
      setError(getErrorMessage(loadError, "Impossible de charger les devis."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const orderedQuotes = useMemo(() => {
    return [...quotes].sort((left, right) => right.created_at - left.created_at);
  }, [quotes]);

  const submitOffer = useCallback(
    async (quoteId: number, payload: { price: number; message: string; scheduledAt?: number }) => {
      setBusyQuoteId(quoteId);
      try {
        await apiClient.put(`/api/partner/orders/${quoteId}/quote-offer`, {
          body: {
            price: payload.price,
            message: payload.message,
            scheduled_at: payload.scheduledAt,
          },
        });
        await load();
      } catch (submitError) {
        throw new Error(getErrorMessage(submitError, "Impossible d'envoyer cette offre."));
      } finally {
        setBusyQuoteId(null);
      }
    },
    [load],
  );

  return {
    quotes: orderedQuotes,
    loading,
    error,
    busyQuoteId,
    submitOffer,
    reload: load,
  };
}
