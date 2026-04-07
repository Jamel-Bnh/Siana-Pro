"use client";

import Link from "next/link";
import { Bell, ChevronDown, CircleHelp, Search } from "lucide-react";

import BrandLogo from "./BrandLogo";

export default function AideHeader() {
	return (
		<header className="border-b border-[#e8edf7] bg-white">
			<div className="mx-auto flex w-full max-w-350 items-center justify-between gap-4 px-4 py-3 lg:px-6">
				<div className="flex items-center gap-8">
					<BrandLogo />

					<nav className="hidden items-center gap-8 md:flex">
						<Link href="/espace-client" className="text-[14px] font-medium text-[#6d7d9c] transition-colors hover:text-[#1f3d7a]">
							Tableau de bord
						</Link>
						<Link
							href="/aide"
							className="border-b-2 border-[#ff8a1c] pb-2 text-[14px] font-semibold text-[#1f3d7a]"
						>
							Centre d&apos;aide
						</Link>
					</nav>
				</div>

				<div className="flex items-center gap-3">
					<label className="hidden h-10 w-65 items-center gap-2 rounded-full bg-[#f5f7fc] px-4 text-[#90a0bf] shadow-[inset_0_0_0_1px_rgba(224,231,244,1)] md:inline-flex lg:w-80">
						<Search className="h-4 w-4" />
						<input
							aria-label="Rechercher une aide"
							placeholder="Rechercher une aide..."
							className="w-full bg-transparent text-[13px] text-[#4a5b7a] placeholder:text-[#9bacca]"
						/>
					</label>

					<button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5e6f92] transition-colors hover:bg-[#f5f7fc]">
						<Bell className="h-4.5 w-4.5" />
					</button>
					<button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full text-[#5e6f92] transition-colors hover:bg-[#f5f7fc]">
						<CircleHelp className="h-4.5 w-4.5" />
					</button>

					<div className="flex items-center gap-2 rounded-full bg-transparent pl-1">
						<div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#e3c2ad] text-[13px] font-bold text-white shadow-sm">
							J
						</div>
						<ChevronDown className="h-4 w-4 text-[#8494b2]" />
					</div>
				</div>
			</div>
		</header>
	);
}