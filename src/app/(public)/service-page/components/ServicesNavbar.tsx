"use client";

import Image from "next/image";
import Link from "next/link";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import UserAccountMenu from "@/components/navigation/UserAccountMenu";

export default function ServicesNavbar() {
  const user = useSessionUser();

  return (
    <header className="w-full border-b border-[#E5E7EB] bg-white">
      <div className="mx-auto flex h-18.25 w-full max-w-7xl items-center justify-between px-10">
        <div className="flex items-center gap-8 lg:gap-10">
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

          <nav className="hidden items-center gap-7 md:flex">
            <Link
              href="/accueil"
              className="text-sm font-medium text-[#667085] hover:text-[#111827] transition-colors"
            >
              Accueil
            </Link>
            <Link href="/service-page" className="text-sm font-semibold text-[#1D4ED8]">
              Nos Services
            </Link>
            <Link
              href="/devenir-pro"
              className="text-sm font-medium text-[#667085] hover:text-[#111827] transition-colors"
            >
              Devenir Pro
            </Link>
            <Link
              href="/a-propos"
              className="text-sm font-medium text-[#667085] hover:text-[#111827] transition-colors"
            >
              A propos
            </Link>
          </nav>
        </div>

        {user ? (
          <UserAccountMenu />
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/login" className="text-sm font-semibold text-[#111827] hover:text-[#1D4ED8] transition-colors">
              Connexion
            </Link>
            <Link
              href="/inscription"
              className="rounded-[10px] bg-[#F97316] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#EA580C]"
            >
              Reserver
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
