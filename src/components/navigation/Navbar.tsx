"use client";

import Link from "next/link";

import Image from "next/image";

export default function Navbar() {
  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="w-full px-6 lg:px-10 py-3 flex items-center justify-between">
        {/* Logo — far left */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="Siana Pro" width={140} height={40} className="h-10 w-auto" />
          <span className="text-xl font-bold text-[#1e2a4a] tracking-tight">Siana Pro</span>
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
              href="/devenir-pro"
              className="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
            >
              Devenir Pro
            </Link>
            <Link
              href="/aide"
              className="text-sm font-medium text-gray-600 hover:text-orange-500 transition-colors"
            >
              Aide
            </Link>
          </nav>

          {/* CTA Button */}
          <Link
            href="/inscription"
            className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
          >
            S&apos;inscrire
          </Link>
        </div>
      </div>
    </header>
  );
}
