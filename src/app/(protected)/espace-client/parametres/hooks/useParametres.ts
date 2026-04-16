"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import {
  DEFAULT_CURRENCY,
  DEFAULT_NOTIFICATION_STATE,
  DEFAULT_TIMEZONE,
} from "../constants";
import type {
  NotificationChannel,
  NotificationKey,
  NotificationState,
  ParamUserProfile,
} from "../types";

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

interface SettingsChannel {
  email: boolean;
  sms: boolean;
  push: boolean;
}

interface SettingsData {
  currency: string;
  timezone: string;
  two_factor_enabled: boolean;
  notifications: {
    reservation: SettingsChannel;
    messages: SettingsChannel;
    offers: SettingsChannel;
  };
}

interface SettingsResponse {
  status: string;
  data: SettingsData;
}

interface ActionResponse {
  status: string;
  message?: string;
}

interface ChangePasswordInput {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

function cloneNotificationState(state: NotificationState): NotificationState {
  return {
    reservation: {
      email: state.reservation.email,
      sms: state.reservation.sms,
      push: state.reservation.push,
    },
    messages: {
      email: state.messages.email,
      sms: state.messages.sms,
      push: state.messages.push,
    },
    offers: {
      email: state.offers.email,
      sms: state.offers.sms,
      push: state.offers.push,
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function readBoolean(value: unknown, fallback: boolean): boolean {
  return typeof value === "boolean" ? value : fallback;
}

function normalizeSettingsNotifications(value: unknown): NotificationState {
  if (!isRecord(value)) {
    return cloneNotificationState(DEFAULT_NOTIFICATION_STATE);
  }

  const reservation = isRecord(value.reservation) ? value.reservation : {};
  const messages = isRecord(value.messages) ? value.messages : {};
  const offers = isRecord(value.offers) ? value.offers : {};

  return {
    reservation: {
      email: readBoolean(
        reservation.email,
        DEFAULT_NOTIFICATION_STATE.reservation.email,
      ),
      sms: readBoolean(
        reservation.sms,
        DEFAULT_NOTIFICATION_STATE.reservation.sms,
      ),
      push: readBoolean(
        reservation.push,
        DEFAULT_NOTIFICATION_STATE.reservation.push,
      ),
    },
    messages: {
      email: readBoolean(
        messages.email,
        DEFAULT_NOTIFICATION_STATE.messages.email,
      ),
      sms: readBoolean(messages.sms, DEFAULT_NOTIFICATION_STATE.messages.sms),
      push: readBoolean(
        messages.push,
        DEFAULT_NOTIFICATION_STATE.messages.push,
      ),
    },
    offers: {
      email: readBoolean(offers.email, DEFAULT_NOTIFICATION_STATE.offers.email),
      sms: readBoolean(offers.sms, DEFAULT_NOTIFICATION_STATE.offers.sms),
      push: readBoolean(offers.push, DEFAULT_NOTIFICATION_STATE.offers.push),
    },
  };
}

function normalizeCurrency(value: string | undefined): string {
  if (!value) {
    return DEFAULT_CURRENCY;
  }

  const currency = value.toUpperCase();
  if (currency === "EUR" || currency === "TND" || currency === "USD") {
    return currency;
  }

  return DEFAULT_CURRENCY;
}

function normalizeTimezone(value: string | undefined): string {
  if (!value) {
    return DEFAULT_TIMEZONE;
  }

  if (
    value === "Europe/Paris" ||
    value === "Africa/Tunis" ||
    value === "Europe/London"
  ) {
    return value;
  }

  return DEFAULT_TIMEZONE;
}

function mapSettingsBody(settings: {
  currency: string;
  timezone: string;
  twoFactorEnabled: boolean;
  notifications: NotificationState;
}): Record<string, unknown> {
  return {
    currency: normalizeCurrency(settings.currency),
    timezone: normalizeTimezone(settings.timezone),
    two_factor_enabled: settings.twoFactorEnabled,
    notifications: {
      reservation: {
        email: settings.notifications.reservation.email,
        sms: settings.notifications.reservation.sms,
        push: settings.notifications.reservation.push,
      },
      messages: {
        email: settings.notifications.messages.email,
        sms: settings.notifications.messages.sms,
        push: settings.notifications.messages.push,
      },
      offers: {
        email: settings.notifications.offers.email,
        sms: settings.notifications.offers.sms,
        push: settings.notifications.offers.push,
      },
    },
  };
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
  const [notificationsFeed, setNotificationsFeed] = useState<
    NotificationItem[]
  >([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [ordersStats, setOrdersStats] = useState<Record<string, number>>({});
  const [notifications, setNotifications] = useState<NotificationState>(
    cloneNotificationState(DEFAULT_NOTIFICATION_STATE),
  );
  const [currency, setCurrency] = useState(DEFAULT_CURRENCY);
  const [timezone, setTimezone] = useState(DEFAULT_TIMEZONE);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingSettings, setSavingSettings] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [deletingAccount, setDeletingAccount] = useState(false);

  const applySettingsData = useCallback((settings?: SettingsData | null) => {
    if (!settings) {
      setNotifications(cloneNotificationState(DEFAULT_NOTIFICATION_STATE));
      setCurrency(DEFAULT_CURRENCY);
      setTimezone(DEFAULT_TIMEZONE);
      setTwoFactorEnabled(false);
      return;
    }

    setNotifications(normalizeSettingsNotifications(settings.notifications));
    setCurrency(normalizeCurrency(settings.currency));
    setTimezone(normalizeTimezone(settings.timezone));
    setTwoFactorEnabled(Boolean(settings.two_factor_enabled));
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const [meRes, settingsRes, notifRes, unreadRes, statsRes] =
        await Promise.all([
          apiClient.get<MeResponse>("/api/user/"),
          apiClient.get<SettingsResponse>("/api/user/settings/"),
          apiClient.get<NotificationsResponse>("/api/notifications/"),
          apiClient.get<UnreadCountResponse>("/api/notifications/unread-count"),
          apiClient.get<OrdersStatsResponse>("/api/orders/my-orders/stats"),
        ]);

      setProfile(meRes.data.user ?? null);
      applySettingsData(settingsRes.data.data ?? null);
      setNotificationsFeed(notifRes.data.data ?? []);
      setUnreadCount(Number(unreadRes.data.data?.unread_count ?? 0));
      setOrdersStats(statsRes.data.data ?? {});
    } catch (loadError) {
      setError(
        getErrorMessage(loadError, "Impossible de charger les parametres."),
      );
      setProfile(null);
      setNotificationsFeed([]);
      applySettingsData(null);
      setUnreadCount(0);
      setOrdersStats({});
    } finally {
      setLoading(false);
    }
  }, [applySettingsData]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const reservationEvents = Number(ordersStats.all ?? 0);
  const messageEvents = Number(ordersStats.messages ?? 0);
  const offerEvents = Number(ordersStats.offers ?? 0);

  const latestNotification = useMemo(() => {
    if (notificationsFeed.length === 0) {
      return null;
    }

    const sorted = [...notificationsFeed].sort(
      (a, b) => b.created_at - a.created_at,
    );
    return sorted[0];
  }, [notificationsFeed]);

  const latestConnectionLabel = useMemo(() => {
    return latestNotification
      ? toDateLabel(latestNotification.created_at)
      : "-";
  }, [latestNotification]);

  const planName = useMemo(() => {
    if (!profile?.role?.name || profile.role.name.toLowerCase() === "client") {
      return "Siana Premium";
    }

    return profile.role.name;
  }, [profile?.role?.name]);

  const locationLabel = useMemo(() => {
    if (!profile?.delegation?.name) {
      return "Aucune localisation";
    }

    const districtName = profile.delegation.district?.name;
    return districtName
      ? `${profile.delegation.name}, ${districtName}`
      : profile.delegation.name;
  }, [profile?.delegation?.district?.name, profile?.delegation?.name]);

  return {
    profile,
    loading,
    error,
    savingSettings,
    updatingPassword,
    deletingAccount,
    notifications,
    currency,
    timezone,
    twoFactorEnabled,
    setCurrency,
    setTimezone,
    setTwoFactorEnabled,
    toggleNotification: (
      key: NotificationKey,
      channel: NotificationChannel,
    ) => {
      setNotifications((prev) => ({
        ...prev,
        [key]: {
          ...prev[key],
          [channel]: !prev[key][channel],
        },
      }));
    },
    saveSettings: async () => {
      setSavingSettings(true);
      try {
        const response = await apiClient.patch<SettingsResponse>(
          "/api/user/settings/",
          {
            body: mapSettingsBody({
              currency,
              timezone,
              twoFactorEnabled,
              notifications,
            }),
          },
        );

        applySettingsData(response.data.data ?? null);
      } catch (saveError) {
        throw new Error(
          getErrorMessage(
            saveError,
            "Impossible de synchroniser les reglages.",
          ),
        );
      } finally {
        setSavingSettings(false);
      }
    },
    changePassword: async ({
      currentPassword,
      newPassword,
      confirmPassword,
    }: ChangePasswordInput) => {
      setUpdatingPassword(true);
      try {
        await apiClient.put<ActionResponse>("/api/user/settings/password", {
          body: {
            current_password: currentPassword,
            new_password: newPassword,
            confirm_password: confirmPassword,
          },
        });
      } catch (changeError) {
        throw new Error(
          getErrorMessage(
            changeError,
            "Impossible de modifier le mot de passe.",
          ),
        );
      } finally {
        setUpdatingPassword(false);
      }
    },
    deleteAccount: async () => {
      setDeletingAccount(true);
      try {
        await apiClient.delete<ActionResponse>("/api/user/");
      } catch (deleteError) {
        throw new Error(
          getErrorMessage(deleteError, "Impossible de supprimer le compte."),
        );
      } finally {
        setDeletingAccount(false);
      }
    },
    refresh,
    locationLabel,
    planName,
    latestConnectionLabel,
    notificationEvents: {
      reservation: reservationEvents,
      messages: messageEvents,
      offers: offerEvents,
    },
    unreadCount,
  };
}
