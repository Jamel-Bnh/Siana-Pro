"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bell, CircleHelp, Search } from "lucide-react";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import {
  getUserAvatarFallbackUrl,
  getUserAvatarUrl,
  getUserDisplayName,
} from "@/lib/user-display";
import BrandLogo from "./BrandLogo";

export default function AideHeader() {
	const user = useSessionUser();
	const displayName = getUserDisplayName(user);
	const avatarUrl = getUserAvatarUrl(user);
	const fallbackAvatarUrl = getUserAvatarFallbackUrl(user);
	const [imageSrc, setImageSrc] = useState(avatarUrl);

	useEffect(() => {
		setImageSrc(avatarUrl);
	}, [avatarUrl]);

	const initial = (displayName.trim().charAt(0) || "U").toUpperCase();

	return (
		<header className="border-b border-[#e8edf7] bg-white">
			<div className="mx-auto flex w-full max-w-350 items-center justify-between gap-4 px-4 py-3 lg:px-6">
				<div className="flex items-center gap-8">
					<BrandLogo />

					<nav className="hidden items-center gap-8 md:flex">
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

					<div className="flex items-center rounded-full bg-transparent pl-1" title={displayName}>
						<div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#e3c2ad] text-[13px] font-bold text-white shadow-sm">
							{imageSrc ? (
								<Image
									src={imageSrc}
									alt={displayName}
									width={40}
									height={40}
									className="h-10 w-10 object-cover"
									onError={() => {
										if (imageSrc !== fallbackAvatarUrl) {
											setImageSrc(fallbackAvatarUrl);
										}
									}}
								/>
							) : (
								initial
							)}
						</div>
					</div>
				</div>
			</div>
		</header>
	);
}