"use client";

import { useCallback, useEffect, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { PartnerDashboardData } from "@/types/partner-dashboard";

type PartnerDashboardResponse = {
	status: string;
	data: PartnerDashboardData;
};

function getErrorMessage(error: unknown, fallback: string) {
	if (error && typeof error === "object" && "message" in error) {
		return String((error as { message?: unknown }).message || fallback);
	}

	return fallback;
}

export function usePartnerDashboard() {
	const [dashboard, setDashboard] = useState<PartnerDashboardData | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const load = useCallback(async () => {
		setLoading(true);
		setError(null);

		try {
			const response = await apiClient.get<PartnerDashboardResponse>("/api/partner/dashboard",);
			setDashboard(response.data.data ?? null);
		} catch (loadError) {
			setDashboard(null);
			setError(
				getErrorMessage(
					loadError,
					"Impossible de charger le dashboard pour le moment.",
				),
			);
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		void load();
	}, [load]);

	return {
		dashboard,
		loading,
		error,
		reload: load,
	};
}
