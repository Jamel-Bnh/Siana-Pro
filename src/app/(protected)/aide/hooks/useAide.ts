"use client";

import { useState } from "react";
import type { LucideIcon } from "lucide-react";

import { AlertTriangle, CalendarClock, CreditCard, ShieldCheck, UserCog } from "lucide-react";

export type AideCategory = {
	title: string;
	description: string;
	articles?: number;
	icon: LucideIcon;
	accent: string;
	badge: string;
	large?: boolean;
};

export type AideFaqItem = {
	question: string;
	answer: string;
};

export type AideStat = {
	value: string;
	label: string;
};

const HELP_CATEGORIES: AideCategory[] = [
	{
		title: "Garantie Siana",
		description:
			"Découvrez comment fonctionne notre protection exclusive pour vos réservations éligibles.",
		icon: ShieldCheck,
		accent: "text-[#2f5ec6]",
		badge: "bg-[#eef4ff] text-[#2f5ec6]",
		large: true,
	},
	{
		title: "Réservations",
		description: "Modification, annulation et gestion de vos rendez-vous.",
		articles: 12,
		icon: CalendarClock,
		accent: "text-[#ff8a1c]",
		badge: "bg-[#fff3e8] text-[#ff8a1c]",
	},
	{
		title: "Paiements",
		description: "Factures, mode de paiement et remboursements.",
		articles: 8,
		icon: CreditCard,
		accent: "text-[#24a25a]",
		badge: "bg-[#edfdf3] text-[#24a25a]",
	},
	{
		title: "Compte & Sécurité",
		description: "Gérez votre identifiant, vos accès et la confidentialité.",
		articles: 15,
		icon: UserCog,
		accent: "text-[#9b5cf6]",
		badge: "bg-[#f3edff] text-[#9b5cf6]",
	},
	{
		title: "Signalement",
		description: "Signaler un comportement ou un problème technique.",
		articles: 5,
		icon: AlertTriangle,
		accent: "text-[#ef4444]",
		badge: "bg-[#fff0f0] text-[#ef4444]",
	},
];

const FAQ_ITEMS: AideFaqItem[] = [
	{
		question: "Comment annuler ma réservation moins de 24h avant ?",
		answer:
			"Vous pouvez ouvrir la réservation concernée, puis utiliser l’option Annuler si elle reste éligible. Selon le délai et le statut, des frais peuvent s’appliquer.",
	},
	{
		question: "Quels sont les délais de remboursement ?",
		answer:
			"Les remboursements sont traités après validation du dossier, puis crédités selon le moyen de paiement utilisé. Le délai varie généralement entre 3 et 10 jours ouvrables.",
	},
	{
		question: "Comment devenir partenaire Siana Pro ?",
		answer:
			"Rendez-vous sur le parcours Devenir Pro, complétez votre profil professionnel et soumettez vos justificatifs. Notre équipe valide ensuite votre dossier.",
	},
];

const STATS: AideStat[] = [
	{ value: "98%", label: "SATISFACTION" },
	{ value: "24/7", label: "SUPPORT DISPO" },
	{ value: "5k+", label: "GUIDES EN LIGNE" },
	{ value: "< 1h", label: "PREMIER CONTACT" },
];

export function useAide() {
	const [openFaq, setOpenFaq] = useState<number | null>(null);

	function toggleFaq(index: number) {
		setOpenFaq((current) => (current === index ? null : index));
	}

	return {
		openFaq,
		toggleFaq,
		helpCategories: HELP_CATEGORIES,
		faqItems: FAQ_ITEMS,
		stats: STATS,
	};
}
