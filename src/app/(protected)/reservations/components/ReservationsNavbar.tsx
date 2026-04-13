import Image from "next/image";
import Link from "next/link";
import { Bell, Plus } from "lucide-react";
import { useSessionUser } from "@/components/auth/SessionUserProvider";
import { getUserAvatarFallbackUrl, getUserAvatarUrl, getUserDisplayName } from "@/lib/user-display";
import type { ViewerProfile } from "../hooks/useReservations";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

interface ReservationsNavbarProps {
  profile: ViewerProfile | null;
}

export default function ReservationsNavbar({ profile }: ReservationsNavbarProps) {
  const sessionUser = useSessionUser();
  const displayName =
    profile?.names?.trim() ||
    profile?.username ||
    getUserDisplayName(sessionUser) ||
    "Profil";
  const avatarSrc = profile?.avatar?.trim() || getUserAvatarUrl(sessionUser);
  const fallbackAvatarSrc = getUserAvatarFallbackUrl(sessionUser);

  return (
    <header className="border-b border-[#e6e6e8] bg-white">
      <div className="mx-auto flex w-full max-w-360 items-center justify-between px-7 py-3">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src={getStaticAssetUrl("/logo.png")}
            alt="Siana Pro"
            width={140}
            height={38}
            className="h-9 w-auto"
          />
          <span className="text-xl font-bold text-[#1e2a4a] tracking-tight">Siana Pro</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link href="/" className="text-[15px] font-medium text-[#5f667a] hover:text-[#ff6b00]">Accueil</Link>
          <Link href="/service-page" className="text-[15px] font-medium text-[#5f667a] hover:text-[#ff6b00]">Services</Link>
          <Link href="/espace-client/reservations" className="text-[15px] font-semibold text-[#ff6b00]">Mes Réservations</Link>
          <Link href="/espace-client/profile" className="text-[15px] font-medium text-[#5f667a] hover:text-[#ff6b00]">Profil</Link>
        </nav>

        <div className="flex items-center gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-[#66708a] hover:bg-[#f3f4f7]"
          >
            <Bell className="h-5 w-5" />
          </button>

          <Link
            href="/artisans"
            className="inline-flex items-center gap-2 rounded-xl bg-[#ff6b00] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#e86000]"
          >
            <Plus className="h-4 w-4" />
            Réserver
          </Link>

          <Link href="/espace-client/profile" className="inline-flex items-center gap-2">
            <span className="hidden text-sm font-medium text-[#5f667a] lg:block">{displayName}</span>
            <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-[#d7dce4] bg-[#f6f8fb]">
              {avatarSrc ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={avatarSrc}
                  alt={displayName}
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    const target = event.currentTarget;
                    if (target.src !== fallbackAvatarSrc) {
                      target.src = fallbackAvatarSrc;
                    }
                  }}
                />
              ) : (
                <span className="text-sm font-bold text-[#6b7280]">{displayName.slice(0, 1).toUpperCase()}</span>
              )}
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
