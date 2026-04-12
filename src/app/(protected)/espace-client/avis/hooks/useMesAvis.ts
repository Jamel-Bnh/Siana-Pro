"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { PublicArtisan } from "@/types/public-services";

export type ReviewStatus = "pending" | "approved" | "rejected";

export type MyReview = {
  id: string;
  partner_id: number;
  rating: number;
  comment?: string | null;
  status: ReviewStatus;
  created_at: number;
  updated_at: number;
  partner?: {
    id: number;
    username: string;
  };
};

type MyOrder = {
  id: number;
  partner_id: number;
  status: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled";
  completed_at: number;
  created_at: number;
  updated_at: number;
  partner?: {
    id: number;
    username: string;
  };
};

export type PendingReview = {
  orderId: number;
  partnerId: number;
  partnerName: string;
  completedAt: number;
};

type ListResponse<T> = {
  status: string;
  data: T[];
  total?: number;
};

type PaginatedListResponse<T> = {
  status: string;
  page?: number;
  limit?: number;
  count?: number;
  total?: number;
  data: T[];
};

type SingleResponse<T> = {
  status: string;
  data: T;
};

function readError(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

function orderActivity(order: MyOrder): number {
  return Number(order.completed_at || order.updated_at || order.created_at || 0);
}

const ORDERS_PAGE_LIMIT = 100;
const MAX_ORDER_PAGES = 50;

export function useMesAvis() {
  const [reviews, setReviews] = useState<MyReview[]>([]);
  const [pendingReviews, setPendingReviews] = useState<PendingReview[]>([]);
  const [artisanByPartnerId, setArtisanByPartnerId] = useState<Record<number, PublicArtisan>>({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyReviewId, setBusyReviewId] = useState<string | null>(null);
  const [busyPartnerId, setBusyPartnerId] = useState<number | null>(null);

  const loadAllCompletedOrders = useCallback(async (): Promise<MyOrder[]> => {
    const orders: MyOrder[] = [];
    let page = 1;
    let total = Number.POSITIVE_INFINITY;

    while (page <= MAX_ORDER_PAGES && orders.length < total) {
      const response = await apiClient.get<PaginatedListResponse<MyOrder>>(
        "/api/orders/my-orders",
        {
          params: {
            status: "completed",
            page,
            limit: ORDERS_PAGE_LIMIT,
          },
        },
      );

      const batch = (response.data.data ?? []).filter(
        (order) => order.status === "completed",
      );

      orders.push(...batch);

      const reportedTotal = Number(response.data.total ?? orders.length);
      total = Number.isFinite(reportedTotal) ? reportedTotal : orders.length;

      if (batch.length === 0 || orders.length >= total) {
        break;
      }

      page += 1;
    }

    return orders;
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [reviewsRes, completedOrders] = await Promise.all([
        apiClient.get<ListResponse<MyReview>>("/api/reviews/my-reviews"),
        loadAllCompletedOrders(),
      ]);

      const nextReviews = reviewsRes.data.data ?? [];

      const reviewedPartnerIds = new Set(nextReviews.map((review) => review.partner_id));

      const pendingByPartner = new Map<number, PendingReview>();
      for (const order of completedOrders) {
        if (reviewedPartnerIds.has(order.partner_id)) {
          continue;
        }

        const activityAt = orderActivity(order);
        const current = pendingByPartner.get(order.partner_id);
        if (!current || activityAt > current.completedAt) {
          pendingByPartner.set(order.partner_id, {
            orderId: order.id,
            partnerId: order.partner_id,
            partnerName: order.partner?.username || `Artisan #${order.partner_id}`,
            completedAt: activityAt,
          });
        }
      }

      const pending = Array.from(pendingByPartner.values()).sort(
        (a, b) => b.completedAt - a.completedAt,
      );

      const partnerIds = Array.from(
        new Set([
          ...nextReviews.map((review) => review.partner_id),
          ...pending.map((item) => item.partnerId),
        ]),
      );

      const artisanResults = await Promise.allSettled(
        partnerIds.map((partnerId) =>
          apiClient.get<SingleResponse<PublicArtisan>>(`/api/public/artisans/${partnerId}`),
        ),
      );

      const artisanMap: Record<number, PublicArtisan> = {};
      artisanResults.forEach((result, index) => {
        if (result.status !== "fulfilled") {
          return;
        }

        const partnerId = partnerIds[index];
        if (!partnerId) {
          return;
        }

        artisanMap[partnerId] = result.value.data.data;
      });

      const normalizedPending = pending.map((item) => {
        const artisan = artisanMap[item.partnerId];
        return {
          ...item,
          partnerName:
            artisan?.name ||
            item.partnerName ||
            `Artisan #${item.partnerId}`,
        };
      });

      setReviews(nextReviews);
      setPendingReviews(normalizedPending);
      setArtisanByPartnerId(artisanMap);
    } catch (loadError) {
      setError(readError(loadError, "Impossible de charger vos avis."));
      setReviews([]);
      setPendingReviews([]);
      setArtisanByPartnerId({});
    } finally {
      setLoading(false);
    }
  }, [loadAllCompletedOrders]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const stats = useMemo(() => {
    const published = reviews.filter((review) => review.status === "approved").length;
    const average =
      reviews.length > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
        : 0;

    return {
      totalReviews: reviews.length,
      totalPublished: published,
      averageRating: average,
      pendingCount: pendingReviews.length,
    };
  }, [pendingReviews.length, reviews]);

  const createReview = useCallback(
    async (payload: { partnerId: number; rating: number; comment?: string }) => {
      setBusyPartnerId(payload.partnerId);
      try {
        await apiClient.post<SingleResponse<MyReview>>("/api/reviews/", {
          body: {
            partner_id: payload.partnerId,
            rating: payload.rating,
            comment: payload.comment?.trim() || "",
          },
        });
        await refresh();
      } catch (createError) {
        throw new Error(readError(createError, "Impossible de creer cet avis."));
      } finally {
        setBusyPartnerId(null);
      }
    },
    [refresh],
  );

  const updateReview = useCallback(
    async (reviewId: string, payload: { rating: number; comment?: string }) => {
      setBusyReviewId(reviewId);
      try {
        await apiClient.put<SingleResponse<MyReview>>(`/api/reviews/${reviewId}`, {
          body: {
            rating: payload.rating,
            comment: payload.comment?.trim() || "",
          },
        });
        await refresh();
      } catch (updateError) {
        throw new Error(readError(updateError, "Impossible de modifier cet avis."));
      } finally {
        setBusyReviewId(null);
      }
    },
    [refresh],
  );

  const deleteReview = useCallback(
    async (reviewId: string) => {
      setBusyReviewId(reviewId);
      try {
        await apiClient.delete(`/api/reviews/${reviewId}`);
        await refresh();
      } catch (deleteError) {
        throw new Error(readError(deleteError, "Impossible de supprimer cet avis."));
      } finally {
        setBusyReviewId(null);
      }
    },
    [refresh],
  );

  return {
    reviews,
    pendingReviews,
    artisanByPartnerId,
    stats,
    loading,
    error,
    busyReviewId,
    busyPartnerId,
    refresh,
    createReview,
    updateReview,
    deleteReview,
  };
}
