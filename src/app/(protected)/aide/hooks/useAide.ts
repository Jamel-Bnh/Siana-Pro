"use client";

import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { LucideIcon } from "lucide-react";
import {
	AlertTriangle,
	CalendarClock,
	CreditCard,
	ShieldCheck,
	UserCog,
} from "lucide-react";

import { fetchHelpCenterContent } from "@/lib/help-center";
import type {
	HelpCenterCategory,
	HelpCenterFaqItem,
	HelpCenterStat,
	HelpCenterSupportChannel,
	HelpCenterIconKey,
} from "@/types/help-center";

export type AideCategory = Omit<HelpCenterCategory, "icon"> & {
	icon: LucideIcon;
};

export type AideFaqItem = HelpCenterFaqItem;

export type AideStat = HelpCenterStat;

export type AideSupportChannel = HelpCenterSupportChannel;

const HELP_CENTER_ICONS: Record<HelpCenterIconKey, LucideIcon> = {
	"shield-check": ShieldCheck,
	"calendar-clock": CalendarClock,
	"credit-card": CreditCard,
	"user-cog": UserCog,
	"alert-triangle": AlertTriangle,
};

export function useAide() {
	const [openFaq, setOpenFaq] = useState<number | null>(null);

	const { data, isLoading, error } = useQuery({
		queryKey: ["public", "help-center"],
		queryFn: fetchHelpCenterContent,
		staleTime: 10 * 60 * 1000,
	});

	function toggleFaq(index: number) {
		setOpenFaq((current) => (current === index ? null : index));
	}

	const helpCategories = useMemo<AideCategory[]>(() => {
		return (data?.categories ?? []).map((category) => ({
			...category,
			icon: HELP_CENTER_ICONS[category.icon] ?? ShieldCheck,
		}));
	}, [data?.categories]);

	return {
		openFaq,
		toggleFaq,
		loading: isLoading,
		error: error instanceof Error ? error.message : null,
		helpCategories,
		faqItems: data?.faq_items ?? [],
		stats: data?.stats ?? [],
		supportChannels: data?.support_channels ?? [],
	};
}
