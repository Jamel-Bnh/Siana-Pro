"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import type { UserProfile } from "../hooks/useProfile";
import {
  User,
  MessageSquare,
  Calendar,
  Heart,
  CreditCard,
  Settings,
} from "lucide-react";

interface Props {
  profile: UserProfile | null;
  loading: boolean;
}

const NAV_ITEMS = [
  { label: "Profil", href: "/espace-client/profile", icon: User, badge: null },
  {
    label: "Messages",
    href: "/espace-client/messages",
    icon: MessageSquare,
    badge: 2,
  },
  {
    label: "Réservations",
    href: "/espace-client/reservations",
    icon: Calendar,
    badge: null,
  },
  {
    label: "Favoris",
    href: "/espace-client/favoris",
    icon: Heart,
    badge: null,
  },
  {
    label: "Paiement",
    href: "/espace-client/paiement",
    icon: CreditCard,
    badge: null,
  },
  {
    label: "Paramètres",
    href: "/espace-client/parametres",
    icon: Settings,
    badge: null,
  },
];

export default function ProfileSidebar({ profile }: Props) {
  const pathname = usePathname();

  const firstName = profile?.names?.split(" ")[0] || profile?.username || "...";

  return (
    <aside className="w-64 shrink-0 bg-white rounded-2xl border border-gray-100 p-5 shadow-sm flex flex-col">
      {/* ================= WELCOME ================= */}
      <div className="flex items-center gap-3 mb-6 px-1">
        {profile?.avatar ? (
          <Image
            src={profile.avatar}
            alt="avatar"
            width={44}
            height={44}
            className="rounded-full object-cover"
          />
        ) : (
          <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-blue-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        )}

        <div>
          <p className="text-xs text-gray-500">Bienvenue,</p>
          <p className="font-bold text-gray-900">{firstName}</p>
        </div>
      </div>

      {/* ================= MENU ================= */}
      <div className="flex flex-col gap-1 mb-6">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
                flex items-center justify-between
                px-4 py-2.5 rounded-xl transition
                ${
                  isActive
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-700 hover:bg-gray-50"
                }
              `}
            >
              <div className="flex items-center gap-3">
                <Icon
                  size={18}
                  className={isActive ? "text-white" : "text-gray-400"}
                />
                <span className="text-sm font-medium">{item.label}</span>
              </div>

              {item.badge ? (
                <span className="bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                  {item.badge}
                </span>
              ) : null}
            </Link>
          );
        })}
      </div>

      {/* ================= HELP ================= */}
      <div className="bg-linear-to-br from-blue-600 to-blue-700 rounded-2xl p-5 text-white mt-auto">
        <div className="w-10 h-10 rounded-full bg-blue-500/60 flex items-center justify-center mb-3">
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z"
            />
          </svg>
        </div>

        <p className="font-semibold text-sm mb-1">Besoin d&apos;aide ?</p>

        <p className="text-xs text-blue-100 mb-4">
          Contactez notre support client disponible 24/7.
        </p>

        <button className="w-full bg-white text-blue-600 font-semibold py-2 rounded-xl text-sm">
          Contacter
        </button>
      </div>
    </aside>
  );
}
