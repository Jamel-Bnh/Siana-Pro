"use client";

import Image from "next/image";
import Link from "next/link";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import UserAccountMenu from "@/components/navigation/UserAccountMenu";

export default function HomeNavbar() {
  const user = useSessionUser();

  return (
    <header className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="nav-layout">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/Container%20(1).png"
            alt="Siana Pro"
            width={120}
            height={25}
            className="h-6 w-auto"
            priority
          />
        </Link>

        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex items-center gap-6">
            <Link href="/" className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors">
              Accueil
            </Link>
            <Link href="/service-page" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Nos Services
            </Link>
            <Link href="/artisans" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Artisans
            </Link>
            <Link href="/devenir-pro" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">
              Devenir Pro
            </Link>
          </nav>

          {user ? (
            <UserAccountMenu />
          ) : (
            <div className="flex items-center gap-3">
              <Link
                href="/login"
                className="border border-gray-300 text-gray-700 text-sm font-medium px-5 py-2 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Connexion
              </Link>
              <Link
                href="/inscription"
                className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-2 rounded-lg transition-colors"
              >
                S&apos;inscrire
              </Link>
            </div>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 text-gray-700 hover:text-gray-900" aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
