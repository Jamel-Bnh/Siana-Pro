"use client";

import { useEffect, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  Heart,
  LogOut,
  MessageSquare,
  Settings,
  UserRound,
} from "lucide-react";

import { logoutAndRedirect } from "@/app/(auth)/actions";
import { useSessionUser } from "@/components/auth/SessionUserProvider";
import {
  getUserAvatarFallbackUrl,
  getUserAvatarUrl,
  getUserDisplayName,
  getUserSubtitle,
} from "@/lib/user-display";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";

const menuItems = [
  { href: "/reservations", label: "Mes reservations", icon: CalendarDays },
  { href: "/favoris", label: "Mes favoris", icon: Heart },
  { href: "/messages", label: "Messages", icon: MessageSquare },
  { href: "/profil", label: "Profil", icon: UserRound },
  { href: "/settings", label: "Parametres", icon: Settings },
] as const;

function LogoutButton() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="outline"
      disabled={pending}
      className="h-12 rounded-lg border-[#D9E1F1] flex items-center justify-center bg-white px-5 text-base font-semibold text-[#4D669F] shadow-none transition hover:border-[#C4D1E8] hover:bg-[#F8FAFD] hover:text-[#3D558D] disabled:cursor-not-allowed disabled:opacity-70"
    >
      <LogOut className="size-6! font-bold!" />
      <span>{pending ? "Déconnexion..." : "Déconnexion"}</span>
    </Button>
  );
}

export default function UserAccountMenu({ className }: { className?: string }) {
  const user = useSessionUser();
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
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

  return (
    <div ref={containerRef} className={cn("relative", className)}>
      <div className="flex items-center gap-3">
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
          className="group flex items-center gap-3  rounded-lg shadow-none h-fit bg-white px-3 py-2 text-left  transition hover:bg-gray-100 "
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

          <span className="hidden min-w-0 text-left !gap-[-10px] sm:block">
            <span className="block truncate text-base font-semibold text-slate-900">
              {displayName}
            </span>
            <span className="block truncate text-sm text-[#5870A8]">
              {subtitle}
            </span>
          </span>
        </Button>

        <form action={logoutAndRedirect}>
          <LogoutButton />
        </form>
      </div>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-3 w-72 overflow-hidden rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)]"
        >
          <div className="flex items-center gap-3 rounded-xl bg-slate-50 px-3 py-3">
            <span className="flex h-11 w-11 shrink-0 overflow-hidden rounded-full border border-slate-200 bg-white">
              <Image
                src={imageSrc}
                alt={displayName}
                width={44}
                height={44}
                className="h-full w-full object-cover"
                onError={() => {
                  if (imageSrc !== fallbackAvatarUrl) {
                    setImageSrc(fallbackAvatarUrl);
                  }
                }}
              />
            </span>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900">
                {displayName}
              </p>
              <p className="truncate text-sm text-slate-500">{subtitle}</p>
            </div>
          </div>

          <div className="mt-2 space-y-1">
            {menuItems.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                role="menuitem"
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900",
                  pathname === href && "bg-slate-100 text-slate-900",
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
