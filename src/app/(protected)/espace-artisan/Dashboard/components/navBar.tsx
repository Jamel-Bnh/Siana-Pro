"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bell, Settings, Search, Menu } from "lucide-react";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import {
  getUserAvatarFallbackUrl,
  getUserAvatarUrl,
  getUserDisplayName,
} from "@/lib/user-display";

type NavBarProps = {
    onOpenSidebar?: () => void;
};

export default function NavBar({ onOpenSidebar }: NavBarProps) {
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
        <header className="border-b border-[#e7ecf5] bg-[#f8faff]">
            <div className="mx-auto flex h-16 w-full items-center justify-between gap-3 px-3 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2 sm:gap-3">
                    <button
                        type="button"
                        onClick={onOpenSidebar}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfe6f2] bg-white text-[#4c5f85] transition-colors hover:bg-[#f1f5fc] lg:hidden"
                        aria-label="Ouvrir le menu"
                    >
                        <Menu className="h-5 w-5" />
                    </button>

                    <label className="hidden h-12 w-full max-w-72.5 items-center gap-2 rounded-full border border-[#dfe6f2] bg-white px-4 text-[#90a0bf] shadow-[0_1px_0_rgba(15,23,42,0.02)] transition-shadow focus-within:border-[#cbd6ea] focus-within:shadow-[0_0_0_3px_rgba(30,92,214,0.08)] md:flex">
						<Search className="h-4 w-4 shrink-0 text-[#6f84a8]" />
						<input
							aria-label="Rechercher"
							placeholder="Rechercher une mission..."
							className="w-full bg-transparent text-[13px] text-[#4a5b7a] outline-none placeholder:text-[#9badc8]"
						/>
					</label>
                </div>

                <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4">
                    <button
                        type="button"
                        className="hidden h-11 items-center rounded-2xl bg-[#1d5be3] px-4 text-[13px] font-semibold text-white shadow-[0_8px_18px_rgba(29,91,227,0.22)] transition-colors hover:bg-[#174cc0] sm:inline-flex"
                    >
                        <span className="mr-1 text-[15px] leading-none">+</span>
                        Nouvelle Quote
                    </button>

                    <button
                        type="button"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6f7f9f] transition-colors hover:bg-white hover:text-[#35507f] sm:h-10 sm:w-10"
                        aria-label="Notifications"
                    >
                        <Bell className="h-5 w-5" />
                    </button>

                    <Link
                        href="/espace-artisan/profil"
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6f7f9f] transition-colors hover:bg-white hover:text-[#35507f] sm:h-10 sm:w-10"
                        aria-label="Paramètres"
                    >
                        <Settings className="h-5 w-5" />
                    </Link>

                    <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border-2 border-[#d8e4fb] bg-[#eef4ff] text-[13px] font-bold text-[#1d5be3] shadow-sm sm:h-10 sm:w-10" title={displayName}>
                        {imageSrc ? (
                            <Image
                                src={imageSrc}
                                alt={displayName}
                                width={40}
                                height={40}
                                className="h-9 w-9 object-cover sm:h-10 sm:w-10"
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
        </header>   
    );
}