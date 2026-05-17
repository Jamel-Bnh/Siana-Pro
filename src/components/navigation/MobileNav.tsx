"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Home,
  Briefcase,
  LifeBuoy,
  User,
  X,
  ArrowLeftRight,
  LogOut,
} from "lucide-react";
import {
  useSessionUser,
  useAccountMode,
  useSetAccountMode,
} from "@/components/auth/SessionUserProvider";
import { useState, useEffect } from "react";
import { mobileNavState } from "@/lib/nav-state";
import { usePathname } from "next/navigation";
import { useFormStatus } from "react-dom";
import {
  getUserAvatarUrl,
  getUserAvatarFallbackUrl,
  getUserDisplayName,
  getUserSubtitle,
} from "@/lib/user-display";
import { isPartnerUser } from "@/lib/account-mode";
import { ESPACE_ARTISAN_NAV_ITEMS } from "@/app/(protected)/espace-artisan/layout/components/EspaceArtisanSidebar";
import { ESPACE_CLIENT_NAV_ITEMS } from "@/app/(protected)/espace-client/layout/components/EspaceClientSidebar";
import { logoutAndRedirect } from "@/app/(auth)/actions";
import { cn } from "@/lib/utils";
import type { SessionUser } from "@/types/auth";

type MobileLink = {
  href: string;
  icon: typeof Home;
  label: string;
  showIf?: (user: SessionUser | null) => boolean;
};

const MOBILE_LINKS: MobileLink[] = [
  { href: "/", icon: Home, label: "Accueil" },
  { href: "/service-page", icon: Briefcase, label: "Services" },
  {
    href: "/devenir-partenaire",
    icon: Briefcase,
    label: "Partenaire",
    showIf: (user: SessionUser | null) => !isPartnerUser(user),
  },
  { href: "/aide", icon: LifeBuoy, label: "Aide" },
] as const;

// Keyed by user.id so state resets automatically when the user changes — no effect needed.
function Avatar({
  user,
  size,
  className,
}: {
  user: SessionUser;
  size: number;
  className?: string;
}) {
  const avatarUrl = getUserAvatarUrl(user);
  const fallbackUrl = getUserAvatarFallbackUrl(user);
  const [src, setSrc] = useState(avatarUrl);

  return (
    <Image
      src={src}
      alt={getUserDisplayName(user)}
      width={size}
      height={size}
      className={cn("h-full w-full object-cover", className)}
      onError={() => {
        if (src !== fallbackUrl) setSrc(fallbackUrl);
      }}
    />
  );
}

function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      disabled={pending}
      className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-500 hover:bg-red-50 rounded-xl transition-colors disabled:opacity-50"
    >
      <LogOut className="w-4 h-4 shrink-0" />
      <span>{pending ? "Déconnexion..." : "Déconnexion"}</span>
    </button>
  );
}

export default function MobileNav() {
  const user = useSessionUser();
  const accountMode = useAccountMode();
  const setAccountMode = useSetAccountMode();
  const pathname = usePathname();
  // Track which pathname the sheet was opened on — when pathname changes it auto-closes.
  const [openAtPath, setOpenAtPath] = useState<string | null>(null);
  const open = openAtPath === pathname;

  const closeSheet = () => setOpenAtPath(null);
  const openSheet = () => setOpenAtPath(pathname);

  const displayName = getUserDisplayName(user);
  const activeMode =
    user && isPartnerUser(user) ? (accountMode ?? "client") : "client";
  const canSwitch = Boolean(user && isPartnerUser(user) && setAccountMode);
  const visibleMobileLinks = MOBILE_LINKS.filter(
    (link) => !link.showIf || link.showIf(user),
  );

  const [isHidden, setIsHidden] = useState(mobileNavState.hidden);
  useEffect(() => mobileNavState.subscribe(setIsHidden), []);

  if (isHidden) {
    return null;
  }

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 md:hidden bg-white border-t border-gray-200 z-40">
        <div className="flex items-center h-16">
          {visibleMobileLinks.map(({ href, icon: Icon, label }) => {
            const active =
              href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex flex-col items-center justify-center flex-1 h-full gap-0.5 transition-colors",
                  active
                    ? "text-orange-500"
                    : "text-gray-400 hover:text-orange-500",
                )}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            );
          })}

          {/* Profile tab */}
          <div className="flex flex-col items-center justify-center flex-1 h-full">
            {user ? (
              <button
                onClick={openSheet}
                className="flex flex-col items-center justify-center w-full h-full gap-0.5 text-gray-400 hover:text-orange-500 transition-colors"
              >
                <span className="flex size-7 overflow-hidden rounded-full border-2 border-gray-200 bg-gray-100">
                  <Avatar key={user.id} user={user} size={28} />
                </span>
                <span className="text-[10px] font-medium">Compte</span>
              </button>
            ) : (
              <Link
                href="/login"
                className="flex flex-col items-center justify-center w-full h-full gap-0.5 text-gray-400 hover:text-orange-500 transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="text-[10px] font-medium">Connexion</span>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Bottom sheet */}
      <AnimatePresence>
        {open && user && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => closeSheet()}
              className="fixed inset-0 z-50 md:hidden bg-black/40"
            />

            <motion.div
              key="sheet"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 340 }}
              className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white rounded-t-2xl shadow-2xl pb-4"
              style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
            >
              {/* Drag handle */}
              <div className="flex justify-center pt-3 pb-2">
                <div className="w-9 h-1 rounded-full bg-gray-200" />
              </div>

              {/* User info */}
              <div className="flex items-center gap-3 mx-4 mb-3 p-3 bg-gray-50 rounded-xl">
                <span className="flex size-11 shrink-0 overflow-hidden rounded-full border border-gray-200 bg-gray-100">
                  <Avatar key={user.id} user={user} size={44} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {displayName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {getUserSubtitle(user)}
                  </p>
                </div>
                <button
                  onClick={() => closeSheet()}
                  className="shrink-0 p-1.5 rounded-full hover:bg-gray-200 transition-colors"
                >
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>

              {/* Links */}
              <div className="px-3 pb-2 space-y-0.5">
                {canSwitch && (
                  <button
                    onClick={() => {
                      setAccountMode?.((m) =>
                        m === "artisan" ? "client" : "artisan",
                      );
                    }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-medium text-blue-700 hover:bg-blue-50 rounded-xl transition-colors"
                  >
                    <ArrowLeftRight className="w-4 h-4 shrink-0" />
                    <span>
                      {activeMode === "artisan"
                        ? "Passer en mode client"
                        : "Passer en mode artisan"}
                    </span>
                  </button>
                )}
                {/* Show only the active role's routes */}
                <div>
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeMode}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.18 }}
                      layout
                    >
                      {(activeMode === "artisan"
                        ? ESPACE_ARTISAN_NAV_ITEMS
                        : ESPACE_CLIENT_NAV_ITEMS
                      ).map(({ href, label, icon: Icon }) => (
                        <Link
                          key={href}
                          href={href}
                          onClick={() => closeSheet()}
                          className={cn(
                            "flex items-center gap-3 px-4 py-2.5 text-sm font-medium rounded-xl transition-colors",
                            pathname.startsWith(href)
                              ? "bg-orange-50 text-orange-600"
                              : "text-gray-600 hover:bg-gray-50 hover:text-gray-900",
                          )}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span>{label}</span>
                        </Link>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Logout */}
              <div className="px-3 pt-2 pb-3 border-t border-gray-100">
                <form action={logoutAndRedirect}>
                  <LogoutButton />
                </form>
              </div>

              {/* keep sheet padding via safe-area inset; no spacer required */}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
