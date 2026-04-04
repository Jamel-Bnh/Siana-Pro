"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";

export interface ParamUserProfile {
  id: number;
  username: string;
  email: string;
  names: string;
  provider?: string;
  role?: { id: number; name: string };
  status?: string;
  delegation?: {
    id: number;
    name: string;
    district?: { id: number; name: string };
  };
}

interface MeResponse {
  status: string;
  user: ParamUserProfile;
}

interface NotificationItem {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: number;
}

interface NotificationsResponse {
  status: string;
  data: NotificationItem[];
}

interface UnreadCountResponse {
  status: string;
  data: {
    unread_count: number;
  };
}

interface OrdersStatsResponse {
  status: string;
  data: Record<string, number>;
}

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

function toDateLabel(unix: number | null | undefined): string {
  if (!unix || unix <= 0) {
    return "-";
  }

  return new Date(unix * 1000).toLocaleString("fr-TN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function useParametres() {
  const [profile, setProfile] = useState<ParamUserProfile | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [ordersStats, setOrdersStats] = useState<Record<string, number>>({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [meRes, notifRes, unreadRes, statsRes] = await Promise.all([
        apiClient.get<MeResponse>("/api/user/"),
        apiClient.get<NotificationsResponse>("/api/notifications/"),
        apiClient.get<UnreadCountResponse>("/api/notifications/unread-count"),
        apiClient.get<OrdersStatsResponse>("/api/orders/my-orders/stats"),
      ]);

      setProfile(meRes.data.user ?? null);
      setNotifications(notifRes.data.data ?? []);
      setUnreadCount(Number(unreadRes.data.data?.unread_count ?? 0));
      setOrdersStats(statsRes.data.data ?? {});
    } catch (loadError) {
      setError(
        getErrorMessage(loadError, "Impossible de charger les parametres."),
      );
      setProfile(null);
      setNotifications([]);
      setUnreadCount(0);
      setOrdersStats({});
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const reservationEvents = Number(ordersStats.all ?? 0);

  const messageEvents = useMemo(() => {
    return notifications.filter(
      (notif) =>
        notif.type.toLowerCase().includes("message") ||
        notif.type.toLowerCase().includes("chat"),
    ).length;
  }, [notifications]);

  const promoEvents = useMemo(() => {
    return notifications.filter(
      (notif) =>
        notif.type.toLowerCase().includes("promo") ||
        notif.type.toLowerCase().includes("offer"),
    ).length;
  }, [notifications]);

  const latestNotificationAt = useMemo(() => {
    if (notifications.length === 0) {
      return null;
    }

    return notifications.reduce<number>(
      (max, notif) => Math.max(max, Number(notif.created_at || 0)),
      0,
    );
  }, [notifications]);

  const locationLabel =
    profile?.delegation?.district?.name || profile?.delegation?.name || "Tunisie";

  const twoFactorEnabled =
    (profile?.provider || "").toLowerCase() !== "local" || unreadCount > 0;

  const planName =
    (profile?.role?.name || "").toLowerCase() === "partner"
      ? "Siana Pro Plus"
      : "Siana Premium";

  const markNotificationsAsRead = useCallback(async () => {
    setSaving(true);
    try {
      await apiClient.patch("/api/notifications/read-all", { body: {} });
      await refresh();
    } finally {
      setSaving(false);
    }
  }, [refresh]);

  return {
    profile,
    notifications,
    unreadCount,
    ordersStats,
    loading,
    error,
    saving,
    refresh,
    markNotificationsAsRead,
    locationLabel,
    twoFactorEnabled,
    planName,
    latestConnectionLabel: toDateLabel(latestNotificationAt),
    notificationEvents: {
      reservation: reservationEvents,
      messages: messageEvents,
      offers: promoEvents,
    },
  };
}
