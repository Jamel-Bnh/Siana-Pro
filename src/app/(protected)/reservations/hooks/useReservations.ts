"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { apiClient } from "@/lib/api-client";
import type { PublicArtisan } from "@/types/public-services";

export type ReservationStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export type ReservationPaymentStatus = "pending" | "paid" | "failed";

export type ReservationTab = "all" | "pending" | "confirmed" | "completed" | "cancelled";

export interface ViewerProfile {
  id: number;
  username: string;
  names: string;
  avatar: string;
}

export interface ReservationOrder {
  id: number;
  customer_id: number;
  partner_id: number;
  status: ReservationStatus;
  address: string;
  geo_location: string;
  notes: string;
  scheduled_at: number;
  completed_at: number;
  total_price: number;
  payment_status: ReservationPaymentStatus;
  payment_method: string;
  payment_reference: string;
  paid_at: number;
  invoice_number: string;
  created_at: number;
  updated_at: number;
  partner?: {
    id: number;
    username: string;
  };
}

export interface ReservationInvoice {
  order_id: number;
  invoice_number: string;
  amount: number;
  payment_status: ReservationPaymentStatus;
  payment_method: string;
  payment_reference: string;
  paid_at: number;
  issued_at: number;
  address: string;
  notes: string;
  scheduled_at: number;
}

interface MeResponse {
  status: string;
  user: ViewerProfile;
}

interface OrdersResponse {
  status: string;
  data: ReservationOrder[];
  total?: number;
}

interface StatsResponse {
  status: string;
  data: Record<string, number>;
}

interface SingleResponse<T> {
  status: string;
  data: T;
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

function normalizeTabStats(raw: Record<string, number> | undefined): Record<ReservationTab, number> {
  const pending = Number(raw?.pending ?? 0);
  const confirmed = Number(raw?.confirmed ?? 0);
  const inProgress = Number(raw?.in_progress ?? 0);
  const completed = Number(raw?.completed ?? 0);
  const cancelled = Number(raw?.cancelled ?? 0);

  return {
    all: Number(raw?.all ?? pending + confirmed + inProgress + completed + cancelled),
    pending,
    confirmed: confirmed + inProgress,
    completed,
    cancelled,
  };
}

function matchTab(order: ReservationOrder, tab: ReservationTab) {
  if (tab === "all") {
    return true;
  }

  if (tab === "confirmed") {
    return order.status === "confirmed" || order.status === "in_progress";
  }

  return order.status === tab;
}

export function useReservations() {
  const [profile, setProfile] = useState<ViewerProfile | null>(null);
  const [orders, setOrders] = useState<ReservationOrder[]>([]);
  const [artisanByPartnerId, setArtisanByPartnerId] = useState<Record<number, PublicArtisan>>({});
  const [stats, setStats] = useState<Record<ReservationTab, number>>({
    all: 0,
    pending: 0,
    confirmed: 0,
    completed: 0,
    cancelled: 0,
  });

  const [activeTab, setActiveTab] = useState<ReservationTab>("all");
  const [searchValue, setSearchValue] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [busyOrderId, setBusyOrderId] = useState<number | null>(null);

  const loadProfile = useCallback(async () => {
    try {
      const response = await apiClient.get<MeResponse>("/api/user/");
      setProfile(response.data.user);
    } catch {
      setProfile(null);
    }
  }, []);

  const loadOrders = useCallback(async (search: string) => {
    const params: Record<string, string | number | boolean | string[]> = {
      page: 1,
      limit: 100,
    };

    if (search.trim()) {
      params.q = search.trim();
    }

    const response = await apiClient.get<OrdersResponse>("/api/orders/my-orders", {
      params,
    });

    const items = response.data.data ?? [];
    setOrders(items);

    const uniquePartnerIds = Array.from(new Set(items.map((item) => item.partner_id).filter(Boolean)));
    if (uniquePartnerIds.length === 0) {
      setArtisanByPartnerId({});
      return;
    }

    const artisanResults = await Promise.allSettled(
      uniquePartnerIds.map((partnerId) =>
        apiClient.get<SingleResponse<PublicArtisan>>(`/api/public/artisans/${partnerId}`),
      ),
    );

    const next: Record<number, PublicArtisan> = {};
    artisanResults.forEach((result, index) => {
      if (result.status === "fulfilled") {
        next[uniquePartnerIds[index]] = result.value.data.data;
      }
    });

    setArtisanByPartnerId(next);
  }, []);

  const loadStats = useCallback(async () => {
    try {
      const response = await apiClient.get<StatsResponse>("/api/orders/my-orders/stats");
      setStats(normalizeTabStats(response.data.data));
    } catch {
      // If stats endpoint fails, keep the last values and derive from current list.
      setStats((prev) => prev);
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      await Promise.all([loadProfile(), loadOrders(searchValue), loadStats()]);
    } catch (fetchError) {
      setError(getErrorMessage(fetchError, "Impossible de charger vos réservations."));
      setOrders([]);
      setArtisanByPartnerId({});
    } finally {
      setLoading(false);
    }
  }, [loadOrders, loadProfile, loadStats, searchValue]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const visibleOrders = useMemo(() => {
    return orders.filter((order) => matchTab(order, activeTab));
  }, [activeTab, orders]);

  const derivedStats = useMemo(() => {
    if (stats.all > 0 || orders.length === 0) {
      return stats;
    }

    const pending = orders.filter((item) => item.status === "pending").length;
    const confirmed = orders.filter((item) => item.status === "confirmed" || item.status === "in_progress").length;
    const completed = orders.filter((item) => item.status === "completed").length;
    const cancelled = orders.filter((item) => item.status === "cancelled").length;

    return {
      all: orders.length,
      pending,
      confirmed,
      completed,
      cancelled,
    };
  }, [orders, stats]);

  const updateReservation = useCallback(async (orderId: number, payload: {
    address?: string;
    notes?: string;
    geo_location?: string;
    scheduled_at?: number;
    total_price?: number;
  }) => {
    setBusyOrderId(orderId);
    try {
      await apiClient.patch(`/api/orders/${orderId}`, {
        body: payload as Record<string, unknown>,
      });
      await refresh();
    } catch (actionError) {
      throw new Error(getErrorMessage(actionError, "Impossible de modifier cette réservation."));
    } finally {
      setBusyOrderId(null);
    }
  }, [refresh]);

  const cancelReservation = useCallback(async (orderId: number) => {
    setBusyOrderId(orderId);
    try {
      await apiClient.put(`/api/orders/${orderId}/cancel`, { body: {} });
      await refresh();
    } catch (actionError) {
      throw new Error(getErrorMessage(actionError, "Impossible d'annuler cette réservation."));
    } finally {
      setBusyOrderId(null);
    }
  }, [refresh]);

  const payReservation = useCallback(async (orderId: number, method = "carte") => {
    setBusyOrderId(orderId);
    try {
      await apiClient.put(`/api/orders/${orderId}/pay`, {
        body: {
          method,
        },
      });
      await refresh();
    } catch (actionError) {
      throw new Error(getErrorMessage(actionError, "Impossible de traiter le paiement."));
    } finally {
      setBusyOrderId(null);
    }
  }, [refresh]);

  const rebookReservation = useCallback(async (orderId: number) => {
    setBusyOrderId(orderId);
    try {
      await apiClient.post(`/api/orders/${orderId}/rebook`, {
        body: {},
      });
      await refresh();
    } catch (actionError) {
      throw new Error(getErrorMessage(actionError, "Impossible de réserver à nouveau."));
    } finally {
      setBusyOrderId(null);
    }
  }, [refresh]);

  const getInvoice = useCallback(async (orderId: number): Promise<ReservationInvoice> => {
    const response = await apiClient.get<SingleResponse<ReservationInvoice>>(`/api/orders/${orderId}/invoice`);
    return response.data.data;
  }, []);

  return {
    profile,
    orders,
    artisanByPartnerId,
    visibleOrders,
    activeTab,
    setActiveTab,
    searchValue,
    setSearchValue,
    stats: derivedStats,
    loading,
    error,
    busyOrderId,
    refresh,
    updateReservation,
    cancelReservation,
    payReservation,
    rebookReservation,
    getInvoice,
  };
}
