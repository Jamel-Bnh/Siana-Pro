"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { ReservationOrder } from "@/types/orders";

export type QuoteTabKey = "new" | "editing" | "eliminated";

type PartnerOrdersResponse = {
	status: string;
	data: ReservationOrder[];
};

function toErrorMessage(error: unknown, fallback: string) {
	if (error && typeof error === "object" && "message" in error) {
		return String((error as { message?: unknown }).message || fallback);
	}

	return fallback;
}

function isEliminated(order: ReservationOrder) {
	return order.status === "cancelled" || order.quote_status === "rejected";
}

function isEditing(order: ReservationOrder) {
	return order.quote_status === "offered" || order.status === "in_progress";
}

function isNewQuote(order: ReservationOrder) {
	return !isEliminated(order) && !isEditing(order);
}

export function usePartnerQuotes() {
	const [orders, setOrders] = useState<ReservationOrder[]>([]);
	const [activeTab, setActiveTab] = useState<QuoteTabKey>("new");
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);
	const [sendingOfferId, setSendingOfferId] = useState<number | null>(null);
	const [rejectingOrderId, setRejectingOrderId] = useState<number | null>(null);

	const load = useCallback(async () => {
		setLoading(true);
		setError(null);

		try {
			const response = await apiClient.get<PartnerOrdersResponse>("/api/partner/orders", {
				params: { flow_type: "quote" },
			});

			const nextOrders = [...(response.data.data ?? [])].sort(
				(left, right) => right.created_at - left.created_at,
			);

			setOrders(nextOrders);
		} catch (loadError) {
			setOrders([]);
			setError(toErrorMessage(loadError, "Impossible de charger les devis."));
		} finally {
			setLoading(false);
		}
	}, []);

	useEffect(() => {
		void load();
	}, [load]);

	const sections = useMemo(() => {
		const next = orders.filter(isNewQuote);
		const editing = orders.filter(isEditing);
		const eliminated = orders.filter(isEliminated);

		return {
			new: next,
			editing,
			eliminated,
		};
	}, [orders]);

	const counts = useMemo(
		() => ({
			new: sections.new.length,
			editing: sections.editing.length,
			eliminated: sections.eliminated.length,
		}),
		[sections],
	);

	const displayedQuotes = sections[activeTab];

	const sendQuickOffer = useCallback(
		async (order: ReservationOrder) => {
			setSendingOfferId(order.id);

			try {
				const fallbackPrice = order.requested_budget > 0 ? order.requested_budget : 120;

				await apiClient.put(`/api/partner/orders/${order.id}/quote-offer`, {
					body: {
						price: fallbackPrice,
						message:
							"Proposition envoyee. Je peux intervenir rapidement avec un devis detaille adapte a votre demande.",
						scheduled_at:
							order.scheduled_at && order.scheduled_at > 0
								? order.scheduled_at
								: Math.floor(Date.now() / 1000) + 86400,
					},
				});

				await load();
				setActiveTab("editing");
			} catch (offerError) {
				setError(toErrorMessage(offerError, "Impossible d'envoyer l'offre."));
			} finally {
				setSendingOfferId(null);
			}
		},
		[load],
	);

	const rejectLocally = useCallback((orderId: number) => {
		setRejectingOrderId(orderId);

		setOrders((previous) =>
			previous.map((order) =>
				order.id === orderId
					? {
							...order,
							quote_status: "rejected",
							status: order.status === "cancelled" ? "cancelled" : order.status,
						}
					: order,
			),
		);

		setRejectingOrderId(null);
		setActiveTab("eliminated");
	}, []);

	return {
		activeTab,
		setActiveTab,
		loading,
		error,
		counts,
		displayedQuotes,
		sendingOfferId,
		rejectingOrderId,
		sendQuickOffer,
		rejectLocally,
		reload: load,
	};
}
