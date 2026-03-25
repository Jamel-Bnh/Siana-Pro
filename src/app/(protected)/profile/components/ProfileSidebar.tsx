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
  { label: "Profil", href: "/profile", icon: User, badge: null },
  {
    label: "Messages",
    href: "/profile/messages",
    icon: MessageSquare,
    badge: 0,
  },
  {
    label: "Réservations",
    href: "/profile/reservations",
    icon: Calendar,
    badge: null,
  },
  { label: "Favoris", href: "/profile/favoris", icon: Heart, badge: null },
  {
    label: "Paiement",
    href: "/profile/paiement",
    icon: CreditCard,
    badge: null,
  },
  {
    label: "Paramètres",
    href: "/profile/parametres",
    icon: Settings,
    badge: null,
  },
];
export default function ProfileSidebar({ profile }: Props) {
  const pathname = usePathname();

  const firstName = profile?.names?.split(" ")[0] || profile?.username || "...";

  return (
    /* ✅ ONE MAIN CONTAINER */
    <aside className="w-70 bg-[#F6F7F9] rounded-3xl p-6 shadow-lg flex flex-col gap-8">
      {/* ================= WELCOME ================= */}
      <div className="bg-[#ECEFF4] rounded-2xl p-4 flex items-center gap-3">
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
      <div className="flex flex-col gap-2">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`
        flex items-center justify-between
        px-5 py-3 rounded-xl transition
        ${
          isActive
            ? "bg-blue-600 text-white shadow-md"
            : "text-black hover:text-white hover:bg-blue-600"
        }
      `}
            >
              <div className="flex items-center gap-3">
                <Icon
                  size={20}
                  className={isActive ? "text-white" : "text-gray-400"}
                />
                <span className="font-medium">{item.label}</span>
              </div>

              {item.badge && (
                <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>

      {/* ================= HELP ================= */}
      <div className="bg-linear-to-br from-blue-600 to-blue-700 rounded-2xl p-5 text-white">
        <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center mb-3">
          ?
        </div>

        <p className="font-bold mb-1">Besoin d&apos;aide ?</p>

        <p className="text-sm text-blue-100 mb-4">
          Contactez notre support client disponible 24/7.
        </p>

        <button className="w-full bg-white text-blue-600 font-semibold py-2 rounded-xl">
          Contacter
        </button>
      </div>
    </aside>
  );
}
