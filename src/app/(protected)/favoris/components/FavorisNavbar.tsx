import Link from "next/link";
import { Search } from "lucide-react";
import type { ViewerProfile } from "../hooks/useFavoris";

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
  const displayName = profile?.names?.trim() || profile?.username || "Mon Compte";
  const avatarSrc = profile?.avatar?.trim();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex w-full max-w-[1560px] items-center gap-6 px-6 py-3 lg:px-10">

        {/* Logo — orange diamond icon + text */}
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#ff6b00]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </div>
          <span className="text-[17px] font-bold text-[#111827]">Siana Pro</span>
        </Link>

        {/* Search bar */}
        <form
          onSubmit={(e) => { e.preventDefault(); onSearchSubmit(); }}
          className="hidden w-full max-w-[340px] shrink items-center rounded-full border border-gray-200 bg-white px-4 py-2.5 md:flex"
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
          <Link href="/"
            className="text-[15px] font-medium text-gray-700 transition-colors hover:text-[#ff6b00]">
            Accueil
          </Link>
          <Link href="/service-page"
            className="text-[15px] font-medium text-gray-700 transition-colors hover:text-[#ff6b00]">
            Services
          </Link>
          <Link href="/profile/reservations"
            className="text-[15px] font-medium text-gray-700 transition-colors hover:text-[#ff6b00]">
            Mes Réservations
          </Link>
          <Link href="/favoris"
            className="text-[15px] font-semibold text-[#ff6b00]">
            Mes Favoris
          </Link>
        </nav>

        {/* Avatar + Mon Compte */}
        <Link href="/profile" className="flex shrink-0 items-center gap-2.5 ml-2">
          <div className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#ff6b00] bg-white overflow-hidden">
            {avatarSrc ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={avatarSrc} alt={displayName} className="h-full w-full object-cover" />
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