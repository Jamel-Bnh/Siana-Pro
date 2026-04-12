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
	const messageEvents = Number(ordersStats.messages ?? 0);
	const offerEvents = Number(ordersStats.offers ?? 0);

	const latestNotification = useMemo(() => {
		if (notifications.length === 0) {
			return null;
		}

		const sorted = [...notifications].sort((a, b) => b.created_at - a.created_at);
		return sorted[0];
	}, [notifications]);

	const latestConnectionLabel = useMemo(() => {
		return latestNotification ? toDateLabel(latestNotification.created_at) : "-";
	}, [latestNotification]);

	const planName = useMemo(() => {
		if (!profile?.role?.name) {
			return "Client";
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
		saving,
		markNotificationsAsRead: async () => {
			setSaving(true);
			try {
				await apiClient.post("/api/notifications/mark-all-read", { body: {} });
				await refresh();
			} finally {
				setSaving(false);
			}
		},
		locationLabel,
		twoFactorEnabled: Boolean(profile?.provider),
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
