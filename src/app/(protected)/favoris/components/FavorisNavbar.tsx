import Link from "next/link";
import { Search } from "lucide-react";
import type { ViewerProfile } from "../hooks/useFavoris";
import Image from "next/image";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

interface FavorisNavbarProps {
  profile: ViewerProfile | null;
  searchValue: string;
  onSearchValueChange: (value: string) => void;
  onSearchSubmit: () => void;
}

export default function FavorisNavbar({
  profile,
  searchValue,
  onSearchValueChange,
  onSearchSubmit,
}: FavorisNavbarProps) {
  const displayName =
    profile?.names?.trim() || profile?.username || "Mon Compte";
  const avatarSrc = profile?.avatar?.trim();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="flex w-full items-center gap-6 px-6 py-3 lg:px-10">
        {/* Logo — far left */}
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src={getStaticAssetUrl("/logo.png")}
            alt="Siana Pro"
            width={140}
            height={40}
            className="h-10 w-auto"
          />
          <span className="text-xl font-bold text-[#1e2a4a] tracking-tight">
            Siana Pro
          </span>
        </Link>

        {/* Search bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSearchSubmit();
          }}
          className="hidden w-full max-w-85 shrink items-center rounded-full border border-gray-200 bg-white px-4 py-2.5 md:flex"
        >
          <Search className="mr-2.5 h-4 w-4 shrink-0 text-gray-400" />
          <input
            value={searchValue}
            onChange={(e) => onSearchValueChange(e.target.value)}
            placeholder="Rechercher un artisan..."
            className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
          />
        </form>

        {/* Nav links */}
        <nav className="ml-auto hidden items-center gap-8 lg:flex">
          <Link
            href="/"
            className="text-[15px] font-medium text-gray-700 transition-colors hover:text-[#ff6b00]"
          >
            Accueil
          </Link>
          <Link
            href="/service-page"
            className="text-[15px] font-medium text-gray-700 transition-colors hover:text-[#ff6b00]"
          >
            Services
          </Link>
          <Link
            href="/espace-client/reservations"
            className="text-[15px] font-medium text-gray-700 transition-colors hover:text-[#ff6b00]"
          >
            Mes Réservations
          </Link>
          <Link
            href="/espace-client/favoris"
            className="text-[15px] font-semibold text-[#ff6b00]"
          >
            Mes Favoris
          </Link>
        </nav>

        {/* Avatar + Mon Compte */}
        <Link
          href="/espace-client/profile"
          className="flex shrink-0 items-center gap-2.5 ml-2"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#ff6b00] bg-white overflow-hidden">
            {avatarSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatarSrc}
                alt={displayName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-sm font-bold text-[#ff6b00]">
                {displayName.slice(0, 1).toUpperCase()}
              </span>
            )}
          </div>
          <span className="hidden text-[15px] font-medium text-gray-700 md:block">
            Mon Compte
          </span>
        </Link>
      </div>
    </header>
  );
}
