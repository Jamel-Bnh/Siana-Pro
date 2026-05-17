"use client";

import Link from "next/link";
import { Bell, Menu } from "lucide-react";
import UserAccountMenu from "@/components/navigation/UserAccountMenu";

type NavBarProps = {
  onOpenSidebar?: () => void;
};

export default function NavBar({ onOpenSidebar }: NavBarProps) {
  // NavBar for artisan dashboard — account menu handles avatar and user actions

  return (
    <header className="border-b border-[#e7ecf5] bg-[#f8faff]">
      <div className="mx-auto flex h-16 w-full items-center justify-between gap-3 px-3 sm:h-20 sm:gap-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onOpenSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#dfe6f2] bg-white text-[#4c5f85] transition-colors hover:bg-[#f1f5fc] lg:hidden"
            aria-label="Ouvrir le menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-3 lg:gap-4">
          <Link
            href="/espace-artisan/notification"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6f7f9f] transition-colors hover:bg-white hover:text-[#35507f] sm:h-10 sm:w-10"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
          </Link>

          <UserAccountMenu />
        </div>
      </div>
    </header>
  );
}
