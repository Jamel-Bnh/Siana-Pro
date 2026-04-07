"use client";

import { Mail, MessageSquare, Phone } from "lucide-react";

export default function ContactSection() {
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
				<article className="rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
					<div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#edf3ff] text-[#2f5ec6]">
						<MessageSquare className="h-5 w-5" />
					</div>
					<h3 className="mt-4 text-[15px] font-bold text-[#1f2f5d]">Discuter avec nous</h3>
					<p className="mt-1 text-[11px] text-[#8a97b4]">Temps de réponse : ~ 2 min</p>
					<button type="button" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#2f63ff] text-[14px] font-semibold text-white transition-colors hover:bg-[#2857df]">
						Démarrer le chat
					</button>
				</article>

				<article className="rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
					<div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#fff2e8] text-[#ff8a1c]">
						<Phone className="h-5 w-5" />
					</div>
					<h3 className="mt-4 text-[15px] font-bold text-[#1f2f5d]">Appelez-nous</h3>
					<p className="mt-1 text-[11px] text-[#8a97b4]">Disponible du Lun au Ven (8h-18h)</p>
					<button type="button" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl border border-[#ff8a1c] bg-white text-[14px] font-semibold text-[#ff8a1c] transition-colors hover:bg-[#fff7f0]">
						Appeler le +33 1 02...
					</button>
				</article>

				<article className="rounded-[18px] bg-white p-5 text-center shadow-[0_8px_22px_rgba(15,23,42,0.04)]">
					<div className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#eef2f8] text-[#6b7d9f]">
						<Mail className="h-5 w-5" />
					</div>
					<h3 className="mt-4 text-[15px] font-bold text-[#1f2f5d]">Envoyez un email</h3>
					<p className="mt-1 text-[11px] text-[#8a97b4]">Réponse sous 24 heures ouvrées</p>
					<button type="button" className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#10182f] text-[14px] font-semibold text-white transition-colors hover:bg-[#0b1224]">
						Ouvrir un ticket
					</button>
				</article>
			</div>
		</section>
	);
}