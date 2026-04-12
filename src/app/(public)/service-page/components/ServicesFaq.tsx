"use client";

import { CircleHelp, ShieldCheck } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

import { fetchHelpCenterContent } from "@/lib/help-center";

export default function ServicesFaq() {
	const { data, isLoading } = useQuery({
		queryKey: ["public", "help-center", "services-faq"],
		queryFn: fetchHelpCenterContent,
		staleTime: 10 * 60 * 1000,
	});

	const faqItems = data?.faq_items.slice(0, 2) ?? [];

	if (isLoading && faqItems.length === 0) {
		return (
			<section className="mt-10 border-t border-[#DCE3EE] pt-10">
				<div className="mx-auto h-8 w-80 rounded bg-[#eef2f8]" />
				<div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
					{Array.from({ length: 2 }).map((_, index) => (
						<div
							key={index}
							className="skeleton-alive rounded-2xl border border-[#DCE3EE] bg-white p-6"
						>
							<div className="h-5 w-5 rounded-full bg-[#eef2f8]" />
							<div className="mt-4 h-4 w-3/4 rounded bg-[#eef2f8]" />
							<div className="mt-3 h-4 w-full rounded bg-[#eef2f8]" />
							<div className="mt-2 h-4 w-5/6 rounded bg-[#eef2f8]" />
						</div>
					))}
				</div>
			</section>
		);
	}

	if (faqItems.length === 0) {
		return null;
	}

	return (
		<section className="mt-10 border-t border-[#DCE3EE] pt-10">
			<h2 className="text-center text-3xl font-bold text-[#0F172A]">
				Questions Frequentes
			</h2>

			<div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
				{faqItems.map((item, index) => {
					const Icon = index === 0 ? CircleHelp : ShieldCheck;

					return (
						<div key={item.question} className="rounded-2xl border border-[#DCE3EE] bg-white p-6">
							<div className="flex items-start gap-3">
								<Icon className="mt-0.5 h-5 w-5 text-[#1D4ED8]" />
								<div>
									<h3 className="text-base font-semibold text-[#101828]">
										{item.question}
									</h3>
									<p className="mt-1 text-sm text-[#667085]">{item.answer}</p>
								</div>
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
}