"use client";

import { Headphones } from "lucide-react";

export default function SupportFab() {
	return (
		<button
			type="button"
			className="fixed bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ff7a1a] text-white shadow-[0_10px_28px_rgba(255,122,26,0.32)] transition-transform hover:scale-105"
			aria-label="Support"
		>
			<Headphones className="h-5 w-5" />
		</button>
	);
}