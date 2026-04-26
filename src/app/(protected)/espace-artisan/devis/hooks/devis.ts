"use client";

import { useCallback, useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { apiClient } from "@/lib/api-client";
import type { ReservationOrder } from "@/types/orders";

export type QuoteTabKey = "new" | "editing" | "eliminated";

export type QuoteOfferInput = {
  price: number;
  message: string;
  scheduledAt?: number;
};

type PartnerOrdersResponse = {
  status: string;
  data: ReservationOrder[];
};

const QUERY_KEY = ["partner-quotes"] as const;

function isEliminated(order: ReservationOrder) {
  return order.status === "cancelled" || order.quote_status === "rejected";
}

function isEditing(order: ReservationOrder) {
  return order.quote_status === "offered" || order.status === "in_progress";
}

function isNewQuote(order: ReservationOrder) {
  return !isEliminated(order) && !isEditing(order);
}

async function fetchPartnerOrders(): Promise<ReservationOrder[]> {
  const response = await apiClient.get<PartnerOrdersResponse>(
    "/api/partner/orders",
    {
      params: { flow_type: "quote" },
    },
  );

  return [...(response.data.data ?? [])].sort(
    (left, right) => right.created_at - left.created_at,
  );
}

export function usePartnerQuotes() {
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<QuoteTabKey>("new");

  const {
    data: orders = [],
    isLoading: loading,
    error: queryError,
    refetch: reload,
  } = useQuery({
    queryKey: QUERY_KEY,
    queryFn: fetchPartnerOrders,
  });

  const error = queryError
    ? ((queryError as Error).message ?? "Impossible de charger les devis.")
    : null;

  const sendOfferMutation = useMutation({
    mutationFn: async ({
      order,
      offer,
    }: {
      order: ReservationOrder;
      offer: QuoteOfferInput;
    }) => {
      await apiClient.put(`/api/partner/orders/${order.id}/quote-offer`, {
        body: {
          price: offer.price,
          message: offer.message,
          scheduled_at:
            offer.scheduledAt && offer.scheduledAt > 0
              ? offer.scheduledAt
              : order.scheduled_at && order.scheduled_at > 0
                ? order.scheduled_at
                : Math.floor(Date.now() / 1000) + 86400,
        },
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      setActiveTab("editing");
    },
  });

  const rejectMutation = useMutation({
    mutationFn: async ({
      orderId,
      message,
    }: {
      orderId: number;
      message?: string;
    }) => {
      await apiClient.put(`/api/partner/orders/${orderId}/quote-reject`, {
        body: {
          message:
            message?.trim() ||
            "Demande refusee pour le moment. N'hesitez pas a soumettre un nouveau devis avec plus de details.",
        },
      });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: QUERY_KEY });
      setActiveTab("eliminated");
    },
  });

  const sections = useMemo(
    () => ({
      new: orders.filter(isNewQuote),
      editing: orders.filter(isEditing),
      eliminated: orders.filter(isEliminated),
    }),
    [orders],
  );

  const counts = useMemo(
    () => ({
      new: sections.new.length,
      editing: sections.editing.length,
      eliminated: sections.eliminated.length,
    }),
    [sections],
  );

  const sendQuickOffer = useCallback(
    (order: ReservationOrder, offer: QuoteOfferInput) =>
      sendOfferMutation.mutateAsync({ order, offer }),
    [sendOfferMutation],
  );

  const rejectQuote = useCallback(
    (orderId: number, message?: string) =>
      rejectMutation.mutateAsync({ orderId, message }),
    [rejectMutation],
  );

  const mutationError =
    sendOfferMutation.error || rejectMutation.error
      ? ((sendOfferMutation.error || rejectMutation.error) as Error).message
      : null;

  return {
    activeTab,
    setActiveTab,
    loading,
    error: error ?? mutationError,
    counts,
    displayedQuotes: sections[activeTab],
    sendingOfferId: sendOfferMutation.isPending
      ? (sendOfferMutation.variables?.order.id ?? null)
      : null,
    rejectingOrderId: rejectMutation.isPending
      ? (rejectMutation.variables?.orderId ?? null)
      : null,
    sendQuickOffer,
    rejectQuote,
    reload,
  };
}
