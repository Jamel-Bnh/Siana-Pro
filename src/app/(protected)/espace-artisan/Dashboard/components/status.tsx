"use client";

import Link from "next/link";
import { CalendarCheck2, MapPin, Star } from "lucide-react";

import type { PartnerDashboardData } from "@/types/partner-dashboard";

type StatusProps = {
	dashboard: PartnerDashboardData | null;
	loading: boolean;
	error: string | null;
	onRetry: () => void;
};

function formatMoneyEUR(value: number) {
	return new Intl.NumberFormat("fr-FR", {
		minimumFractionDigits: 2,
		maximumFractionDigits: 2,
	}).format(value);
}

export default function Status({ dashboard, loading, error, onRetry }: StatusProps) {
	if (loading) {
		return (
			<section className="space-y-4 p-4 sm:p-6">
				<div className="h-10 w-72 rounded-xl bg-[#dbe3f2] skeleton-alive" />
				<div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
					<div className="h-24 rounded-2xl bg-[#dbe3f2] skeleton-alive" />
					<div className="h-24 rounded-2xl bg-[#dbe3f2] skeleton-alive" />
					<div className="h-24 rounded-2xl bg-[#dbe3f2] skeleton-alive" />
					<div className="h-24 rounded-2xl bg-[#dbe3f2] skeleton-alive" />
				</div>
			</section>
		);
	}

	if (error || !dashboard) {
		return (
			<section className="p-4 sm:p-6">
				<div className="rounded-2xl border border-[#f5c3c3] bg-[#fff5f5] p-4 text-[#9f2525]">
					<p className="text-sm font-semibold">{error || "Impossible de charger le dashboard."}</p>
					<button
						type="button"
						onClick={onRetry}
						className="mt-3 rounded-lg bg-[#1d5be3] px-4 py-2 text-xs font-semibold text-white"
					>
						Réessayer
					</button>
				</div>
			</section>
		);
	}

	return (
		<section className="space-y-6 p-4 sm:p-6">
			<div className="flex flex-wrap items-start justify-between gap-4">
				<div>
					<h1 className="text-[36px] font-extrabold tracking-tight text-[#101828]">
						Bonjour, {dashboard.greeting_name}
					</h1>
					<p className="mt-1 text-[18px] text-[#4868a2]">
						Voici l&apos;état de votre activité pour ce <span className="font-semibold text-[#1d5be3]">{dashboard.date_label}</span>.
					</p>
				</div>

				<div className="flex min-w-55 items-center gap-3 rounded-2xl border border-[#d5e5d9] bg-[#f5fcf7] px-4 py-3">
					<div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e0f5e6] text-[#2f8a45]">
						<Star className="h-5 w-5" />
					</div>
					<div>
						<p className="text-[11px] font-semibold uppercase text-[#6b7f75]">Statut B3</p>
						<p className="text-[23px] font-bold text-[#163d21]">Vérifié &amp; {dashboard.summary.zone_status}</p>
					</div>
				</div>
			</div>

			<div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
				<article className="rounded-2xl border border-[#dce3f2] bg-white p-4">
					<p className="text-[13px] font-semibold text-[#61739a]">Chiffre d&apos;affaires (Mois)</p>
					<p className="mt-1 text-[30px] font-extrabold text-[#101828]">{formatMoneyEUR(dashboard.summary.monthly_revenue_eur)} EUR</p>
					<p className="mt-2 text-[16px] font-semibold text-[#10a45b]">+{Math.round(dashboard.summary.monthly_goal_progress)}% vs objectif</p>
				</article>

				<article className="rounded-2xl border border-[#dce3f2] bg-white p-4">
					<p className="text-[13px] font-semibold text-[#61739a]">Interventions réalisées</p>
					<p className="mt-1 text-[32px] font-extrabold text-[#101828]">{dashboard.summary.completed_interventions}</p>
					<p className="mt-2 text-[14px] font-semibold text-[#1d5be3]">Objectif mensuel: {dashboard.summary.monthly_goal}</p>
				</article>

				<article className="rounded-2xl border border-[#dce3f2] bg-white p-4">
					<p className="text-[13px] font-semibold text-[#61739a]">Score Performance</p>
					<p className="mt-1 text-[32px] font-extrabold text-[#101828]">{dashboard.summary.performance_score}/5</p>
					<p className="mt-2 text-[12px] font-medium text-[#4868a2]">Basé sur {dashboard.summary.reviews_count} avis clients</p>
				</article>

				<article className="rounded-2xl bg-[#1f57d1] p-4 text-white shadow-[0_10px_24px_rgba(31,87,209,0.35)]">
					<p className="text-[13px] font-semibold uppercase tracking-[0.04em]">Missions Urgentes</p>
					<p className="mt-1 text-[36px] font-extrabold">{dashboard.summary.urgent_missions_count}</p>
					<p className="text-[12px] text-[#d8e4ff]">Actif pour votre zone</p>
				</article>
			</div>

			<div className="grid gap-4 xl:grid-cols-[1.65fr_1fr]">
				<section className="rounded-2xl border border-[#dce3f2] bg-white p-4">
					<div className="mb-3 flex items-center justify-between">
						<div className="flex items-center gap-2">
							<CalendarCheck2 className="h-5 w-5 text-[#1d5be3]" />
							<h2 className="text-[32px] font-extrabold text-[#0f172a]">Aujourd&apos;hui</h2>
						</div>
						<Link href="/espace-artisan/reservations" className="text-[16px] font-semibold text-[#1d5be3]">
							Voir agenda complet
						</Link>
					</div>

					<div className="space-y-3">
						{dashboard.today_schedule.length === 0 ? (
							<p className="rounded-xl bg-[#f6f8fc] p-4 text-[14px] text-[#66758f]">Aucune intervention planifiée aujourd&apos;hui.</p>
						) : (
							dashboard.today_schedule.map((item) => (
								<article key={item.order_id} className="flex flex-wrap items-center gap-4 rounded-xl border border-[#e4eaf6] p-3">
									<div className="w-16 shrink-0 text-center">
										<p className="text-[28px] font-extrabold text-[#101828]">{item.time_label}</p>
										<p className="text-[11px] font-semibold uppercase text-[#8a97ae]">{item.duration_label}</p>
									</div>

									<div className="min-w-0 flex-1">
										<p className="text-[11px] font-bold uppercase tracking-[0.04em] text-[#1d5be3]">{item.type_label}</p>
										<p className="mt-0.5 text-[16px] font-bold text-[#111827]">{item.title}</p>
										<p className="mt-1 flex items-center gap-1 text-[12px] text-[#5a6f92]">
											<MapPin className="h-3.5 w-3.5" />
											{item.address}
										</p>
									</div>

									{item.urgent ? (
										<span className="rounded-full bg-[#fff0db] px-2 py-1 text-[10px] font-bold uppercase text-[#d97706]">Urgent</span>
									) : null}
								</article>
							))
						)}
					</div>
				</section>

				<section className="rounded-2xl border border-[#dce3f2] bg-[#f7f9ff] p-4">
					<div className="mb-3 flex items-center justify-between">
						<h2 className="text-[32px] font-extrabold text-[#101828]">A faire</h2>
						<span className="rounded-full bg-[#b91c1c] px-2 py-1 text-[10px] font-bold text-white">
							{dashboard.todo_items.length} nouveaux
						</span>
					</div>

					<div className="space-y-3">
						{dashboard.todo_items.length === 0 ? (
							<p className="rounded-xl bg-white p-4 text-[14px] text-[#66758f]">Aucune action urgente.</p>
						) : (
							dashboard.todo_items.map((item) => (
								<article key={item.order_id} className="rounded-xl border border-[#dce3f2] bg-white p-3">
									<p className="text-[10px] font-bold uppercase tracking-[0.04em] text-[#6f7f9f]">{item.badge_label}</p>
									<p className="mt-1 text-[14px] font-bold text-[#111827]">{item.title}</p>
									<div className="mt-2 flex items-center justify-between">
										<p className="text-[12px] text-[#61739a]">{item.client_name}</p>
										<Link href={item.action_href} className="text-[12px] font-bold text-[#1d5be3]">
											{item.action_label}
										</Link>
									</div>
								</article>
							))
						)}
					</div>
				</section>
			</div>

			<section className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#224db8] px-6 py-5 text-white">
				<div>
					<h3 className="text-[37px] font-extrabold">{dashboard.promotion_title}</h3>
					<p className="mt-1 max-w-2xl text-[16px] text-[#d8e4ff]">{dashboard.promotion_text}</p>
				</div>
				<Link
					href={dashboard.promotion_cta_href}
					className="rounded-xl bg-white px-4 py-2 text-[14px] font-bold text-[#1f4db8]"
				>
					{dashboard.promotion_cta_label}
				</Link>
			</section>
		</section>
	);
}
