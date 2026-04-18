"use client";

import Link from "next/link";
import Image from "next/image";
import { useSessionUser } from "@/components/auth/SessionUserProvider";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

const NAV_LINKS = [
  { href: "/service-page", label: "Services" },
  { href: "/artisans", label: "Trouver un artisan" },
  { href: "/devenir-partenaire", label: "Devient Partenaire" },
  { href: "/contact", label: "Nous contacter" },
];

export default function ArtisanProfileNavbar() {
  const user = useSessionUser();
  const firstName = user?.firstName || user?.first_name || "";

  return (
    <header className="w-full border-b border-[#e7e9ee] bg-white">
      <div className="mx-auto flex w-full max-w-330 items-center justify-between px-6 py-3 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={getStaticAssetUrl("/Container%20(1).png")}
            alt="Siana Pro"
            width={120}
            height={26}
            className="h-6 w-auto"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#4f5f7a] transition-colors hover:text-[#1f4fbf]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/espace-client/reservations"
          className="inline-flex items-center rounded-lg bg-[#1f4fbf] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1a46aa]"
        >
          {firstName ? `Reserver (${firstName})` : "Reserver"}
        </Link>
      </div>
    </header>
  );
}
