"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  CreditCard,
  Heart,
  MessageSquare,
  Settings,
  User,
} from "lucide-react";

import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "Profil", href: "/espace-client/profile", icon: User },
  {
    label: "Mes reservations",
    href: "/espace-client/reservations",
    icon: Calendar,
  },
  { label: "Messages", href: "/espace-client/messages", icon: MessageSquare },
  { label: "Favoris", href: "/espace-client/favoris", icon: Heart },
  { label: "Paiement", href: "/espace-client/paiement", icon: CreditCard },
  { label: "Parametres", href: "/espace-client/parametres", icon: Settings },
] as const;

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function EspaceClientSidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex w-full flex-col rounded-2xl bg-white p-4 lg:min-h-[calc(100dvh-260px)] lg:w-full lg:max-w-72 lg:self-start lg:border-r lg:border-[#e1eaf9] lg:shadow-none">
      <div className="px-1 pb-4">
        <h2 className="text-[21px] font-extrabold leading-tight text-[#224186]">
          Tableau de bord
        </h2>
        <p className="text-[12px] text-[#7285ad]">Espace Client</p>
      </div>

      <nav className="space-y-1.5">
        {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
          const active = isActivePath(pathname, href);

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

      <div className="mt-8 rounded-2xl border border-[#fbd6b6] bg-[#fff4ea] p-3 lg:mt-auto">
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
    </aside>
  );
}