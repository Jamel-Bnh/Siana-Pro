"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { useSessionUser } from "@/components/auth/SessionUserProvider";
import UserAccountMenu from "@/components/navigation/UserAccountMenu";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Accueil" },
  { href: "/service-page", label: "Services" },
  { href: "/devenir-pro", label: "Devenir Pro" },
  { href: "/aide", label: "Aide" },
] as const;

export default function Navbar() {
  const user = useSessionUser();
  const pathname = usePathname();

  const isActiveLink = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="w-full border-b border-[#E8EEF6] bg-white/95 backdrop-blur">
      <div className="flex w-full items-center justify-between gap-6 px-6 py-3 lg:px-10">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Siana Pro"
            width={140}
            height={40}
            className="h-10 w-auto"
          />
          <span className="text-xl font-bold tracking-tight text-[#1E2A4A]">
            Siana Pro
          </span>
        </Link>

        <div className="hidden items-center gap-4 md:flex">
          <nav className="flex items-center rounded-full border border-[#E3EAF5] bg-[#F7F9FC] p-1.5 shadow-[0_10px_30px_-22px_rgba(37,99,235,0.55)]">
            {navItems.map(({ href, label }) => {
              const active = isActiveLink(href);

              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-4 py-2 text-sm font-semibold tracking-[0.01em] transition-all duration-200",
                    active
                      ? "bg-white text-[#F28C28] shadow-[0_8px_18px_-14px_rgba(15,23,42,0.55)]"
                      : "text-[#5B6787] hover:bg-white hover:text-[#1E2A4A]",
                  )}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {user ? (
            <UserAccountMenu />
          ) : (
            <Link
              href="/inscription"
              className="rounded-full bg-[#F28C28] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_14px_28px_-18px_rgba(242,140,40,0.9)] transition-all hover:-translate-y-0.5 hover:bg-[#E17B17]"
            >
              S&apos;inscrire
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
