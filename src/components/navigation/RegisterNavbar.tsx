"use client";

import Link from "next/link";
import Image from "next/image";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import UserAccountMenu from "@/components/navigation/UserAccountMenu";

export default function RegisterNavbar() {
  const user = useSessionUser();

  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="w-full px-6 lg:px-10 py-3 flex items-center justify-between">
        {/* Logo — far left */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo_register.png"
            alt="Siana Pro"
            width={28}
            height={28}
            className="h-7 w-auto"
          />
          <span className="text-lg font-bold text-[#1e2a4a] tracking-tight leading-none">
            Siana Pro
          </span>
        </Link>

        {/* Navigation Links + CTA — grouped on the far right */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
            >
              Accueil
            </Link>
            <Link
              href="/service-page"
              className="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
            >
              Services
            </Link>
            <Link
              href="/a-propos"
              className="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
            >
              À propos
            </Link>
            {!user ? (
              <Link
                href="/login"
                className="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
              >
                Connexion
              </Link>
            ) : null}
          </nav>

          {user ? (
            <UserAccountMenu />
          ) : (
            <Link
              href="/devenir-pro"
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
            >
              Devenir pro
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
