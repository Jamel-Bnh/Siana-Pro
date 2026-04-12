"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import type { AideFaqItem } from "../hooks/useAide";

type Props = {
	faqItems: AideFaqItem[];
	openFaq: number | null;
	onToggleFaq: (index: number) => void;
	loading?: boolean;
};


export default function FaqSection({ faqItems, openFaq, onToggleFaq, loading }: Props) {
	if (loading && faqItems.length === 0) {
		return (
			<>
				<div className="mt-8 flex items-end justify-between gap-4">
					<div className="h-6 w-56 rounded bg-[#eef2f8]" />
					<div className="h-4 w-28 rounded bg-[#eef2f8]" />
				</div>

				<div className="mt-4 space-y-3">
					{Array.from({ length: 3 }).map((_, index) => (
						<div
							key={index}
							className="skeleton-alive rounded-2xl border border-[#edf1f7] bg-white px-5 py-4 shadow-[0_8px_22px_rgba(15,23,42,0.03)]"
						>
							<div className="h-4 w-4/5 rounded bg-[#eef2f8]" />
						</div>
					))}
				</div>
			</>
		);
	}

	return (
		<>
			<div className="mt-8 flex items-end justify-between gap-4">
				<h2 className="text-[20px] font-bold text-[#1e2f5f] lg:text-[22px]">Questions fréquentes</h2>
				<Link href="/conditions" className="text-[13px] font-semibold text-[#2f5ec6] transition-colors hover:text-[#1f3d7a]">
					Voir tout le FAQ
				</Link>
			</div>

			<div className="mt-4 space-y-3">
				{faqItems.map((item, index) => {
					const open = openFaq === index;

					return (
						<div key={item.question} className="rounded-2xl border border-[#edf1f7] bg-white shadow-[0_8px_22px_rgba(15,23,42,0.03)]">
							<button
								type="button"
								onClick={() => onToggleFaq(index)}
								className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
							>
								<span className="text-[14px] font-semibold text-[#27417d] lg:text-[15px]">{item.question}</span>
								<ChevronDown className={`h-4 w-4 shrink-0 text-[#9aa9c3] transition-transform ${open ? "rotate-180" : ""}`} />
							</button>

							{open ? (
								<div className="border-t border-[#edf1f7] px-5 py-4 text-[13px] leading-6 text-[#667996] lg:text-[14px]">
									{item.answer}
								</div>
							) : null}
						</div>
					);
				})}
			</div>
		</>
	);
}