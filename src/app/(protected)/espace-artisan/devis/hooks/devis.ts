"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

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
		async (order: ReservationOrder, offer: QuoteOfferInput) => {
			setSendingOfferId(order.id);
			setError(null);

			try {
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

	const rejectQuote = useCallback(
		async (orderId: number, message?: string) => {
			setRejectingOrderId(orderId);
			setError(null);

			try {
				await apiClient.put(`/api/partner/orders/${orderId}/quote-reject`, {
					body: {
						message:
							message?.trim() ||
							"Demande refusee pour le moment. N'hesitez pas a soumettre un nouveau devis avec plus de details.",
					},
				});

				await load();
				setActiveTab("eliminated");
			} catch (rejectError) {
				setError(toErrorMessage(rejectError, "Impossible de refuser le devis."));
			} finally {
				setRejectingOrderId(null);
			}
		},
		[load],
	);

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
		rejectQuote,
		reload: load,
	};
}
