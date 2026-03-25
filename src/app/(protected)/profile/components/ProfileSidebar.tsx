"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { UserProfile } from "../hooks/useProfile";

interface ProfileSidebarProps {
  profile: UserProfile | null;
  loading: boolean;
}

const NAV_ITEMS = [
  {
    label: "Profil",
    href: "/profile",
    enabled: true,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    ),
  },
  {
    label: "Messages",
    href: "/profile/messages",
    enabled: false,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
        />
      </svg>
    ),
  },
  {
    label: "Reservations",
    href: "/profile/reservations",
    enabled: false,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    label: "Favoris",
    href: "/profile/favoris",
    enabled: false,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    ),
  },
  {
    label: "Paiement",
    href: "/profile/paiement",
    enabled: false,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
        />
      </svg>
    ),
  },
  {
    label: "Parametres",
    href: "/profile/parametres",
    enabled: false,
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
        />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

export default function ProfileSidebar({ profile, loading }: ProfileSidebarProps) {
  const pathname = usePathname();

  const displayName = profile?.names?.trim()
    ? profile.names.trim().split(" ")[0]
    : profile?.username ?? "...";

  return (
    <aside className="w-64 shrink-0 flex flex-col gap-3">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-4 flex items-center gap-3">
        {loading ? (
          <div className="w-10 h-10 rounded-full bg-gray-200 animate-pulse shrink-0" />
        ) : profile?.avatar ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={profile.avatar}
            alt={displayName}
            className="w-10 h-10 rounded-full object-cover shrink-0 border-2 border-white shadow"
          />
        ) : (
          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>
        )}
        <div className="min-w-0">
          <p className="text-xs text-gray-400 leading-tight">Bienvenue,</p>
          <p className="font-bold text-gray-900 text-sm truncate">{displayName}</p>
        </div>
      </div>

      <nav className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          const className = `flex items-center gap-3 px-5 py-3.5 text-sm font-medium transition-colors relative ${
            item.enabled
              ? isActive
                ? "bg-blue-600 text-white"
                : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              : "text-gray-400 bg-gray-50 cursor-not-allowed"
          }`;

          if (!item.enabled) {
            return (
              <div key={item.href} aria-disabled="true" className={className}>
                <span className="text-gray-300">{item.icon}</span>
                <span className="flex-1">{item.label}</span>
              </div>
            );
          }

          return (
            <Link key={item.href} href={item.href} className={className}>
              <span className={isActive ? "text-white" : "text-gray-400"}>
                {item.icon}
              </span>
              <span className="flex-1">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="bg-blue-600 rounded-2xl p-5 text-white">
        <div className="w-9 h-9 rounded-full bg-blue-500 flex items-center justify-center mb-3">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
            />
          </svg>
        </div>
        <p className="font-bold text-sm mb-1">Besoin d&apos;aide ?</p>
        <p className="text-blue-100 text-xs leading-relaxed mb-4">
          Contactez notre support client disponible 24/7.
        </p>
        <button className="w-full bg-white text-blue-600 text-sm font-semibold py-2 rounded-xl hover:bg-blue-50 transition-colors">
          Contacter
        </button>
      </div>
    </aside>
  );
}
