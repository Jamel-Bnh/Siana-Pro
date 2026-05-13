"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  CalendarCheck2,
  Wallet,
  BarChart3,
  Bell,
  ShieldCheck,
  Clock3,
  AlertTriangle,
  User,
  FileText,
  MessageSquare,
  Wrench,
  Sparkles,
} from "lucide-react";

import { cn } from "@/lib/utils";

export const ESPACE_ARTISAN_NAV_ITEMS = [
  { label: "Dashboard", href: "/espace-artisan/Dashboard", icon: LayoutGrid },
  { label: "Profil", href: "/espace-artisan/profil", icon: User },
  { label: "Services", href: "/espace-artisan/services", icon: Wrench },
  { label: "Demandes de devis", href: "/espace-artisan/devis", icon: FileText },
  {
    label: "Reservations",
    href: "/espace-artisan/reservations",
    icon: CalendarCheck2,
  },
  { label: "Messages", href: "/espace-artisan/messages", icon: MessageSquare },
  {
    label: "Calendrier",
    href: "/espace-artisan/calendrier",
    icon: CalendarCheck2,
  },
  { label: "Notifications", href: "/espace-artisan/notification", icon: Bell },
  { label: "Litiges", href: "/espace-artisan/litiges", icon: AlertTriangle },
  {
    label: "Statistiques",
    href: "/espace-artisan/statistique",
    icon: BarChart3,
  },
  { label: "Historique", href: "/espace-artisan/Historique", icon: Clock3 },
  { label: "Portefeuille", href: "/espace-artisan/portfeuil", icon: Wallet },
  {
    label: "Verification B3",
    href: "/espace-artisan/verificationi_B3",
    icon: ShieldCheck,
  },
] as const;

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function EspaceArtisanSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex w-full flex-col gap-4 lg:w-full lg:max-w-72">
      <aside className="w-full rounded-2xl bg-white p-4">
        <div className="px-1 pb-4">
          <p className="text-[12px] text-[#7285ad]">Espace Artisan</p>
        </div>

        <nav className="space-y-1.5">
          {ESPACE_ARTISAN_NAV_ITEMS.map(({ href, label, icon: Icon }) => {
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
      </aside>

      <div className="rounded-2xl border border-[#d6e3ff] bg-[#eef4ff] p-4">
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-semibold text-[#1d4ed8]">
          <Sparkles className="h-3.5 w-3.5" />
          Reactivite artisan
        </div>
        <p className="mt-3 text-sm font-semibold text-[#1d3f8f]">
          Repondez vite aux demandes de devis pour convertir plus de missions.
        </p>
        <p className="mt-2 text-xs leading-5 text-[#5670a6]">
          Vos devis et reservations sont maintenant separes pour garder un suivi
          plus clair.
        </p>
      </div>
    </div>
  );
}
