"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  CreditCard,
  FileText,
  Gift,
  Heart,
  MessageSquare,
  Settings,
  Star,
  User,
} from "lucide-react";

import { cn } from "@/lib/utils";

export const ESPACE_CLIENT_NAV_ITEMS = [
  { label: "Profil", href: "/espace-client/profile", icon: User },
  { label: "Messages", href: "/espace-client/messages", icon: MessageSquare },
  {
    label: "Mes reservations",
    href: "/espace-client/reservations",
    icon: Calendar,
  },
  { label: "Favoris", href: "/espace-client/favoris", icon: Heart },
  { label: "Mes avis", href: "/espace-client/avis", icon: Star },
  { label: "Paiement", href: "/espace-client/paiement", icon: CreditCard },
  {
    label: "Factures",
    href: "/espace-client/paiement/factures",
    icon: FileText,
  },
  { label: "Parrainage", href: "/espace-client/parrainage", icon: Gift },
  { label: "Parametres", href: "/espace-client/parametres", icon: Settings },
] as const;

function getActiveHref(pathname: string) {
  const exactMatch = ESPACE_CLIENT_NAV_ITEMS.find(
    (item) => item.href === pathname,
  );
  if (exactMatch) {
    return exactMatch.href;
  }

  const nestedMatch = ESPACE_CLIENT_NAV_ITEMS.filter((item) =>
    pathname.startsWith(`${item.href}/`),
  ).sort((left, right) => right.href.length - left.href.length)[0];

  return nestedMatch?.href ?? "";
}

export default function EspaceClientSidebar() {
  const pathname = usePathname();
  const activeHref = getActiveHref(pathname);

  return (
    <div className="flex w-full flex-col gap-4 lg:w-full lg:max-w-72">
      <aside className="w-full rounded-2xl bg-white p-4">
        <div className="px-1 pb-4">
          <p className="text-[12px] text-[#7285ad]">Espace Client</p>
        </div>

        <nav className="space-y-1.5">
          {ESPACE_CLIENT_NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = activeHref === href;

            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-medium transition-colors",
                  active
                    ? "bg-[#d8e4fa] text-[#1d448f]"
                    : "text-[#364d76] hover:bg-[#dde6f7] hover:text-[#1d448f]",
                )}
              >
                <Icon
                  className={cn(
                    "h-4 w-4",
                    active
                      ? "text-[#1d448f]"
                      : "text-[#6278a1] group-hover:text-[#1d448f]",
                  )}
                />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      <div className="rounded-2xl border border-[#fbd6b6] bg-[#fff4ea] p-3">
        <p className="text-[10px] uppercase tracking-[0.08em] text-[#d2691f]">
          Besoin d&apos;aide ?
        </p>
        <p className="mt-2 text-[11px] leading-4 text-[#b35a20]">
          Notre equipe est la pour vous.
        </p>
        <button
          type="button"
          className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-[#f97316] px-3 py-2 text-[12px] font-semibold text-white transition-colors hover:bg-[#ea670f]"
        >
          Contactez-nous
        </button>
      </div>
    </div>
  );
}
