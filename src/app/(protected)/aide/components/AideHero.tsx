"use client";

import { Search } from "lucide-react";

export default function AideHero() {
	return (
		<div className="rounded-[28px] bg-[#2949a0] px-6 py-8 text-white shadow-[0_18px_40px_rgba(41,73,160,0.22)] lg:px-10 lg:py-10">
			<div className="mx-auto max-w-3xl text-center">
				<h1 className="text-[28px] font-extrabold leading-tight tracking-[-0.03em] lg:text-[40px]">
					Comment pouvons-nous vous aider ?
				</h1>
				<p className="mx-auto mt-3 max-w-2xl text-[13px] leading-6 text-[#d6e0ff] lg:text-[15px]">
					Recherchez des réponses rapides dans nos guides et notre base de
					connaissances, ou contactez notre équipe si vous avez besoin d&apos;un
					accompagnement.
				</p>

				<div className="mx-auto mt-6 flex w-full max-w-2xl items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_10px_30px_rgba(24,39,84,0.18)] lg:px-5">
					<Search className="h-5 w-5 shrink-0 text-[#97a5c1]" />
					<input
						placeholder="Décrivez votre problème (ex: annuler une réservation...)"
						className="w-full bg-transparent text-[14px] text-[#41608a] placeholder:text-[#9aa9c3] lg:text-[15px]"
					/>
				</div>

				<div className="mt-4 flex flex-wrap items-center justify-center gap-2 text-[12px] text-[#d6e0ff]">
					<span className="mr-1 text-[#bcd0ff]">Recherches fréquentes :</span>
					{[
						"Politique de remboursement",
						"Modifier profil",
						"Facturation",
					].map((tag) => (
						<button
							key={tag}
							type="button"
							className="rounded-full border border-[#4d6bc5] bg-[#2f53ad] px-3 py-1 font-medium text-white transition-colors hover:bg-[#355ab7]"
						>
							{tag}
						</button>
					))}
				</div>
			</div>
		</div>
	);
}