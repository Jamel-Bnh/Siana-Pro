"use client";

import { Mail, MessageSquare, Phone } from "lucide-react";

import type { AideSupportChannel } from "../hooks/useAide";

type Props = {
	supportChannels: AideSupportChannel[];
	loading?: boolean;
};

function getChannelIcon(type: AideSupportChannel["type"]) {
	switch (type) {
		case "phone":
			return Phone;
		case "email":
			return Mail;
		default:
			return MessageSquare;
	}
}

function getChannelStyles(type: AideSupportChannel["type"]) {
	switch (type) {
		case "phone":
			return {
				iconWrap: "bg-[#fff2e8] text-[#ff8a1c]",
				button: "border border-[#ff8a1c] bg-white text-[#ff8a1c] transition-colors hover:bg-[#fff7f0]",
			};
		case "email":
			return {
				iconWrap: "bg-[#eef2f8] text-[#6b7d9f]",
				button: "bg-[#10182f] text-white transition-colors hover:bg-[#0b1224]",
			};
		default:
			return {
				iconWrap: "bg-[#edf3ff] text-[#2f5ec6]",
				button: "bg-[#2f63ff] text-white transition-colors hover:bg-[#2857df]",
			};
	}
}

export default function ContactSection({ supportChannels, loading }: Props) {
	if (loading && supportChannels.length === 0) {
		return (
			<section className="mt-8 rounded-[26px] bg-[#f4f7fc] px-5 py-6 lg:px-6 lg:py-7">
				<div className="max-w-3xl">
					<div className="h-6 w-64 rounded bg-[#eef2f8]" />
					<div className="mt-2 h-4 w-80 rounded bg-[#eef2f8]" />
				</div>

				<div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
					{Array.from({ length: 3 }).map((_, index) => (
						<article
							key={index}
							className="skeleton-alive rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
						>
							<div className="mx-auto h-11 w-11 rounded-full bg-[#eef2f8]" />
							<div className="mx-auto mt-4 h-4 w-28 rounded bg-[#eef2f8]" />
							<div className="mx-auto mt-2 h-3 w-32 rounded bg-[#eef2f8]" />
							<div className="mt-4 h-11 w-full rounded-xl bg-[#eef2f8]" />
						</article>
					))}
				</div>
			</section>
		);
	}

	if (supportChannels.length === 0) {
		return null;
	}

	return (
		<section className="mt-8 rounded-[26px] bg-[#f4f7fc] px-5 py-6 lg:px-6 lg:py-7">
			<div className="max-w-3xl">
				<h2 className="text-[20px] font-bold text-[#1e2f5f] lg:text-[22px]">
					Vous ne trouvez pas votre réponse ?
				</h2>
				<p className="mt-1 text-[13px] text-[#6c7f9f] lg:text-[14px]">
					Nos agents sont disponibles pour vous accompagner.
				</p>
			</div>

			<div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
				{supportChannels.map((channel) => {
					const Icon = getChannelIcon(channel.type);
					const styles = getChannelStyles(channel.type);

					return (
						<article
							key={channel.type}
							className="rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]"
						>
							<div className={`mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full ${styles.iconWrap}`}>
								<Icon className="h-5 w-5" />
							</div>
							<h3 className="mt-4 text-[15px] font-bold text-[#1f2f5d]">{channel.title}</h3>
							<p className="mt-1 text-[11px] text-[#8a97b4]">{channel.description}</p>
							<button
								type="button"
								className={`mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl text-[14px] font-semibold ${styles.button}`}
							>
								{channel.action_label}
							</button>
						</article>
					);
				})}
			</div>
		</section>
	);
}