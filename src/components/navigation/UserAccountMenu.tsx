"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeftRight, Bell, InfoIcon, LogOut } from "lucide-react";

import { ESPACE_ARTISAN_NAV_ITEMS } from "@/app/(protected)/espace-artisan/layout/components/EspaceArtisanSidebar";
import { ESPACE_CLIENT_NAV_ITEMS } from "@/app/(protected)/espace-client/layout/components/EspaceClientSidebar";
import { logoutAction } from "@/app/(auth)/actions";
import {
  useAccountMode,
  useSetAccountMode,
  useSessionUser,
} from "@/components/auth/SessionUserProvider";
import {
  getUserAvatarFallbackUrl,
  getUserAvatarUrl,
  getUserDisplayName,
  getUserSubtitle,
} from "@/lib/user-display";
import { cn } from "@/lib/utils";
import { useNavigationProgress } from "@/providers/navigation-progress-provider";
import { Button } from "../ui/button";
import { isPartnerUser } from "@/lib/account-mode";

const staticMenuItems = [
  { href: "/a-propos", label: "À propos", icon: InfoIcon },
] as const;

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function LogoutButton({ onClick }: { onClick: () => void | Promise<void> }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => {
        void onClick();
      }}
      className="h-12 rounded-lg cursor-pointer border-[#D9E1F1] flex items-center justify-center bg-white px-5 text-base font-semibold text-[#4D669F] shadow-none transition hover:border-[#C4D1E8] hover:bg-[#F8FAFD] hover:text-[#3D558D] disabled:cursor-not-allowed disabled:opacity-70"
    >
      <LogOut className="size-6! font-bold!" />
      <span>Déconnexion</span>
    </Button>
  );
}

function AccessModeToggle({
  mode,
  onToggle,
}: {
  mode: "client" | "artisan";
  onToggle: () => void;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onToggle}
      className="h-11 w-full justify-start gap-3 rounded-xl border-[#D9E1F1] bg-[#F8FAFD] px-4 text-left text-sm font-semibold text-[#35528c] shadow-none transition hover:border-[#C4D1E8] hover:bg-[#EEF4FF] hover:text-[#26427a]"
    >
      <ArrowLeftRight className="size-4" />
      <span>
        {mode === "artisan"
          ? "Passer en mode client"
          : "Passer en mode artisan"}
      </span>
    </Button>
  );
}

export default function UserAccountMenu({ className }: { className?: string }) {
  const user = useSessionUser();
  const router = useRouter();
  const accountMode = useAccountMode();
  const setAccountMode = useSetAccountMode();
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const { start, done } = useNavigationProgress();
  const avatarUrl = getUserAvatarUrl(user);
  const fallbackAvatarUrl = getUserAvatarFallbackUrl(user);
  const [imageSrc, setImageSrc] = useState(avatarUrl);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    setImageSrc(avatarUrl);
  }, [avatarUrl]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (!user) {
    return null;
  }

  const displayName = getUserDisplayName(user);
  const subtitle = getUserSubtitle(user);
  const activeMode = isPartnerUser(user) ? (accountMode ?? "client") : "client";
  const roleMenuItems =
    activeMode === "artisan"
      ? ESPACE_ARTISAN_NAV_ITEMS
      : ESPACE_CLIENT_NAV_ITEMS;
  const menuItems = [...roleMenuItems, ...staticMenuItems];
  const canSwitchModes = isPartnerUser(user) && Boolean(setAccountMode);

  async function handleLogout() {
    start();

    try {
      await logoutAction();
      router.replace("/login");
      router.refresh();
    } catch {
      done();
    }
  }

  return (
    <div
      ref={containerRef}
      className={cn("relative cursor-pointer", className)}
    >
      <div className="flex items-center gap-3 ">
        <div className="hidden items-center gap-3 sm:flex">
          <div className="relative flex gap-2 h-11 w-11 items-center justify-center rounded-full  bg-white text-slate-500 ">
            <Bell className="h-6 w-5" />
            <span className=" h-2 w-2 rounded-full bg-[#2563EB] ring-2 ring-white" />
          </div>
          <div className="h-10 w-px bg-slate-200" />
        </div>

        <Button
          type="button"
          aria-expanded={open}
          aria-haspopup="menu"
          aria-label="Ouvrir le menu du compte"
          onClick={() => setOpen((current) => !current)}
          className="group flex cursor-pointer items-center gap-3  rounded-lg shadow-none h-fit bg-white px-3 py-2 text-left  transition hover:bg-gray-100 "
        >
          <span className="flex size-10 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-slate-100">
            <Image
              src={imageSrc}
              alt={displayName}
              width={48}
              height={48}
              className="h-full w-full object-cover"
              onError={() => {
                if (imageSrc !== fallbackAvatarUrl) {
                  setImageSrc(fallbackAvatarUrl);
                }
              }}
            />
          </span>

          <span className="hidden min-w-0 text-left gap-[-10px]! sm:block">
            <span className="block truncate text-base font-semibold text-slate-900">
              {displayName}
            </span>
            <span className="block truncate text-sm text-[#5870A8]">
              {subtitle}
            </span>
          </span>
        </Button>

        <LogoutButton onClick={handleLogout} />
      </div>

      {open ? (
        <div
          role="menu"
          className="absolute right-32 top-full z-50 mt-3 w-60 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)]"
        >
          <div className="space-y-2">
            {canSwitchModes ? (
              <AccessModeToggle
                mode={activeMode}
                onToggle={() => {
                  setAccountMode?.((current) =>
                    current === "artisan" ? "client" : "artisan",
                  );
                }}
              />
            ) : null}

            {menuItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900",
                  isActivePath(pathname, href) && "bg-slate-100 text-slate-900",
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
