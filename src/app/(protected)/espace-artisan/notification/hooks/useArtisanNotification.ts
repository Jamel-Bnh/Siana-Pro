"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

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
  data: { unread_count: number };
};

const NOTIFICATIONS_KEY = ["artisan-notifications"] as const;
const UNREAD_COUNT_KEY = ["artisan-notifications-unread"] as const;

async function fetchNotifications(): Promise<NotificationItem[]> {
  const res = await apiClient.get<NotificationsResponse>(
    "/api/partner/notification",
  );
  return res.data.data ?? [];
}

async function fetchUnreadCount(): Promise<number> {
  const res = await apiClient.get<UnreadResponse>(
    "/api/partner/notification/unread-count",
  );
  return res.data.data?.unread_count ?? 0;
}

export function useArtisanNotification() {
  const queryClient = useQueryClient();

  const {
    data: notifications = [],
    isLoading: notificationsLoading,
    error: notificationsError,
    refetch,
  } = useQuery({
    queryKey: NOTIFICATIONS_KEY,
    queryFn: fetchNotifications,
  });

  const { data: unreadCount = 0, isLoading: unreadLoading } = useQuery({
    queryKey: UNREAD_COUNT_KEY,
    queryFn: fetchUnreadCount,
  });

  const markAsReadMutation = useMutation({
    mutationFn: (notificationId: string) =>
      apiClient.patch(`/api/partner/notification/${notificationId}/read`, {
        body: {},
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY });
      queryClient.invalidateQueries({ queryKey: UNREAD_COUNT_KEY });
    },
  });

  const markAllAsReadMutation = useMutation({
    mutationFn: () =>
      apiClient.patch("/api/partner/notification/read-all", { body: {} }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: NOTIFICATIONS_KEY });
      queryClient.invalidateQueries({ queryKey: UNREAD_COUNT_KEY });
    },
  });

  return {
    notifications,
    unreadCount,
    loading: notificationsLoading || unreadLoading,
    error: notificationsError
      ? ((notificationsError as Error).message ??
        "Impossible de charger les notifications.")
      : null,
    markAsRead: markAsReadMutation.isPending
      ? undefined
      : (id: string) => markAsReadMutation.mutate(id),
    markAllAsRead: markAllAsReadMutation.isPending
      ? undefined
      : () => markAllAsReadMutation.mutate(),
    reload: refetch,
  };
}
