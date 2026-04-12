"use client";

import { ArrowRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

import type { AideCategory } from "../hooks/useAide";

type Props = {
	helpCategories: AideCategory[];
	loading?: boolean;
};


export default function HelpCategoriesSection({ helpCategories, loading }: Props) {
	if (loading && helpCategories.length === 0) {
		return (
			<div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
				<article className="skeleton-alive rounded-[22px] border border-[#edf1f7] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)] lg:col-span-2 lg:p-6">
					<div className="h-11 w-11 rounded-xl bg-[#eef4ff]" />
					<div className="mt-4 h-6 w-3/5 rounded bg-[#eef2f8]" />
					<div className="mt-3 h-4 w-full rounded bg-[#eef2f8]" />
					<div className="mt-2 h-4 w-4/5 rounded bg-[#eef2f8]" />
				</article>

				{Array.from({ length: 4 }).map((_, index) => (
					<article
						key={index}
						className="skeleton-alive rounded-[22px] border border-[#edf1f7] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
					>
						<div className="h-11 w-11 rounded-xl bg-[#eef2f8]" />
						<div className="mt-4 h-5 w-2/3 rounded bg-[#eef2f8]" />
						<div className="mt-2 h-4 w-full rounded bg-[#eef2f8]" />
						<div className="mt-4 h-4 w-1/3 rounded bg-[#eef2f8]" />
					</article>
				))}
			</div>
		);
	}

	if (helpCategories.length === 0) {
		return null;
	}

	const highlighted = helpCategories[0];
	const serviceCards = helpCategories.slice(1);
	const HighlightIcon = highlighted.icon;

	return (
		<div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
			<article className="rounded-[22px] border border-[#edf1f7] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)] lg:col-span-2 lg:p-6">
				<div className="flex items-start justify-between gap-6">
					<div className="max-w-xl">
						<div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#eef4ff] text-[#2f5ec6]">
							<HighlightIcon className="h-5 w-5" />
						</div>
						<h2 className="mt-4 text-[18px] font-bold text-[#1e2f5f] lg:text-[20px]">
							{highlighted.title}
						</h2>
						<p className="mt-2 text-[13px] leading-6 text-[#687b9f] lg:text-[14px]">
							{highlighted.description}
						</p>
						<Link href="/conditions" className="mt-4 inline-flex items-center gap-2 text-[14px] font-semibold text-[#ff8a1c] transition-colors hover:text-[#ea6f00]">
							En savoir plus
							<ArrowRight className="h-4 w-4" />
						</Link>
					</div>

					<div className="hidden h-32 w-32 shrink-0 items-center justify-center rounded-full border-2 border-dashed border-[#cfe0ff] bg-[#f4f8ff] lg:flex lg:h-36 lg:w-36">
						<div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#e8f0ff] text-[#9db7ea]">
							<HighlightIcon className="h-10 w-10" />
						</div>
					</div>
				</div>
			</article>

			{serviceCards.map((category) => {
				const Icon = category.icon as LucideIcon;

				return (
					<article
						key={category.title}
						className="rounded-[22px] border border-[#edf1f7] bg-white p-5 shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
					>
						<div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${category.badge}`}>
							<Icon className="h-5 w-5" />
						</div>
						<h3 className="mt-4 text-[18px] font-bold text-[#1e2f5f]">{category.title}</h3>
						<p className="mt-2 text-[13px] leading-6 text-[#687b9f]">{category.description}</p>
						<p className={`mt-4 text-[14px] font-semibold ${category.accent}`}>{category.articles} articles</p>
					</article>
				);
			})}
		</div>
	);
}