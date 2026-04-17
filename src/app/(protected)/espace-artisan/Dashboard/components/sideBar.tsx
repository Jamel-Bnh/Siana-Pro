"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import {
	BriefcaseBusiness,
	CalendarDays,
	CircleHelp,
	FileText,
	LayoutGrid,
	LogOut,
	ShieldCheck,
	Wrench,
} from "lucide-react";

import { logoutAndRedirect } from "@/app/(auth)/actions";
import { useSessionUser } from "@/components/auth/SessionUserProvider";
import { apiClient } from "@/lib/api-client";
import { getUserDisplayName, getUserSubtitle } from "@/lib/user-display";
import { cn } from "@/lib/utils";

type PartnerRequestStatus = "pending" | "approved" | "rejected";

type PartnerRequestResponse = {
	status: string;
	data: {
		verification_status: PartnerRequestStatus;
	} | null;
};

const SIDEBAR_ITEMS = [
	{ label: "Tableau de bord", href: "/espace-artisan/Dashboard", icon: LayoutGrid },
	{ label: "Services", href: "/service-page", icon: BriefcaseBusiness },
	{ label: "Devis", href: "/espace-artisan/devis", icon: FileText },
	{ label: "Calendrier", href: "/espace-artisan/reservations", icon: CalendarDays },
	{ label: "Verification B3", href: "/devenir-partenaire", icon: ShieldCheck },
] as const;

function isActivePath(pathname: string, href: string) {
	return pathname === href || pathname.startsWith(`${href}/`);
}

function verificationHint(status: PartnerRequestStatus | null) {
	if (status === "approved") {
		return "Verifie";
	}

	if (status === "pending") {
		return "En attente";
	}

	if (status === "rejected") {
		return "A corriger";
	}

	return "Non renseigne";
}

export default function SideBar() {
	const pathname = usePathname();
	const user = useSessionUser();
	const displayName = getUserDisplayName(user);
	const subtitle = getUserSubtitle(user).toUpperCase();
	const [verificationStatus, setVerificationStatus] =
		useState<PartnerRequestStatus | null>(null);

	useEffect(() => {
		let mounted = true;

		async function loadPartnerVerification() {
			try {
				const response = await apiClient
					.get<PartnerRequestResponse>("/api/user/partner-request")
					.catch(() =>
						apiClient.get<PartnerRequestResponse>("/api/user/partner-request/"),
					);

				if (!mounted) {
					return;
				}

				setVerificationStatus(response.data.data?.verification_status ?? null);
			} catch {
				if (mounted) {
					setVerificationStatus(null);
				}
			}
		}

		void loadPartnerVerification();

		return () => {
			mounted = false;
		};
	}, []);

	return (
		<aside className="flex min-h-screen w-full max-w-61.25 flex-col border-r border-[#dfe5f1] bg-[#f3f5f9] px-4 py-5">
			<div className="rounded-2xl bg-transparent px-2">
				<div className="flex items-center gap-3">
					<span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2a56d3] text-white shadow-[0_10px_22px_rgba(42,86,211,0.3)]">
						<Wrench className="h-5 w-5" />
					</span>
					<div className="min-w-0">
						<p className="truncate text-[14px] font-extrabold leading-none text-[#1f4398]">
							Espace Artisan
						</p>
						<p className="mt-1 truncate text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c8ba7]">
							{(displayName || subtitle).toUpperCase()}
						</p>
					</div>
				</div>
			</div>

			<nav className="mt-8 space-y-1.5 px-1">
				{SIDEBAR_ITEMS.map(({ label, href, icon: Icon }) => {
					const active = isActivePath(pathname, href);
					const isVerificationRow = href === "/devenir-partenaire";

					return (
						<Link
							key={href}
							href={href}
							className={cn(
								"group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors",
								active
									? "bg-[#2a56d3] text-white"
									: "text-[#4d5f7d] hover:bg-white hover:text-[#21479f]",
							)}
						>
							<Icon
								className={cn(
									"h-5 w-5",
									active ? "text-white" : "text-[#566983] group-hover:text-[#21479f]",
								)}
							/>
							<span className="truncate">{label}</span>
							{isVerificationRow ? (
								<span
									className={cn(
										"ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold",
										verificationStatus === "approved" && "bg-[#dcfce7] text-[#166534]",
										verificationStatus === "pending" && "bg-[#fef3c7] text-[#92400e]",
										verificationStatus === "rejected" && "bg-[#fee2e2] text-[#b91c1c]",
										verificationStatus === null && "bg-[#e2e8f0] text-[#334155]",
									)}
								>
									{verificationHint(verificationStatus)}
								</span>
							) : null}
						</Link>
					);
				})}
			</nav>

			<div className="mt-auto border-t border-[#d7deeb] pt-4">
				<Link
					href="/devenir-partenaire"
					  className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#ff7300] px-4 text-[15px] font-extrabold text-white shadow-[0_8px_18px_rgba(255,115,0,0.28)] transition-colors hover:bg-[#ea6900]"
				>
					Disponibilite
				</Link>

				<div className="mt-4 space-y-1 px-1">
					<Link
						href="/aide"
						className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-[#4d5f7d] transition-colors hover:bg-white hover:text-[#21479f]"
					>
						<CircleHelp className="h-5 w-5" />
						Aide
					</Link>

					<form action={logoutAndRedirect}>
						<button
							type="submit"
							  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold text-[#d91c1c] transition-colors hover:bg-white"
						>
							<LogOut className="h-5 w-5" />
							Deconnexion
						</button>
					</form>
				</div>
			</div>
		</aside>
	);
}
