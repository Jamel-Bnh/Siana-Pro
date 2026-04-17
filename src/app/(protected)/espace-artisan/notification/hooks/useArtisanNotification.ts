"use client";

import { useCallback, useEffect, useState } from "react";

import { apiClient } from "@/lib/api-client";

type NotificationItem = {
  id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  created_at: number;
};

type NotificationsResponse = {
  status: string;
  data: NotificationItem[];
};

type UnreadResponse = {
  status: string;
  data: {
    unread_count: number;
  };
};

function toErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

export function useArtisanNotification() {
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [notificationsResponse, unreadResponse] = await Promise.all([
        apiClient.get<NotificationsResponse>("/api/partner/notification"),
        apiClient.get<UnreadResponse>("/api/partner/notification/unread-count"),
      ]);

      setNotifications(notificationsResponse.data.data ?? []);
      setUnreadCount(unreadResponse.data.data?.unread_count || 0);
    } catch (loadError) {
      setNotifications([]);
      setUnreadCount(0);
      setError(toErrorMessage(loadError, "Impossible de charger les notifications."));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const markAsRead = useCallback(
    async (notificationId: string) => {
      await apiClient.patch(`/api/partner/notification/${notificationId}/read`, { body: {} });
      await load();
    },
    [load],
  );

  const markAllAsRead = useCallback(async () => {
    await apiClient.patch("/api/partner/notification/read-all", { body: {} });
    await load();
  }, [load]);

  return {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
    reload: load,
  };
}
