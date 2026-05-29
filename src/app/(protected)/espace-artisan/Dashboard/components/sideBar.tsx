"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BriefcaseBusiness,
  Bell,
  BarChart3,
  CalendarDays,
  CircleHelp,
  FileText,
  History,
  LayoutGrid,
  LogOut,
  MessageSquare,
  Scale,
  ShieldCheck,
  UserCircle2,
  Wallet,
  Wrench,
} from "lucide-react";

import { logoutAndRedirect } from "@/app/(auth)/actions";
import { cn } from "@/lib/utils";
import type {
  PartnerDashboardData,
  PartnerDashboardMenuIconKey,
  PartnerDashboardVerificationStatus,
} from "@/types/partner-dashboard";

type SideBarProps = {
  dashboard: PartnerDashboardData | null;
  loading: boolean;
  className?: string;
  onNavigate?: () => void;
};

const iconByKey: Record<
  PartnerDashboardMenuIconKey,
  React.ComponentType<{ className?: string }>
> = {
  "layout-grid": LayoutGrid,
  briefcase: BriefcaseBusiness,
  "file-text": FileText,
  calendar: CalendarDays,
  "shield-check": ShieldCheck,
  "message-square": MessageSquare,
  "user-circle": UserCircle2,
  history: History,
  "bar-chart-3": BarChart3,
  scale: Scale,
  wallet: Wallet,
  bell: Bell,
};

function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function verificationHint(
  status: PartnerDashboardVerificationStatus | undefined,
) {
  if (status === "approved") {
    return "Vérifié";
  }

  if (status === "pending") {
    return "En attente";
  }

  if (status === "rejected") {
    return "A corriger";
  }

  return "Non renseigne";
}

export default function SideBar({
  dashboard,
  loading,
  className,
  onNavigate,
}: SideBarProps) {
  const pathname = usePathname();
  const menuItems = dashboard?.sidebar.menu ?? [];
  const brandTitle = dashboard?.sidebar.brand_title ?? "";
  const brandSubtitle = dashboard?.sidebar.brand_subtitle ?? "";
  const verificationStatus = dashboard?.verification_status;
  const availabilityHref = dashboard?.sidebar.availability_href ?? "#";
  const availabilityText = dashboard?.sidebar.availability_text ?? "";
  const helpHref = dashboard?.sidebar.help_href ?? "#";
  const helpText = dashboard?.sidebar.help_text ?? "";
  const logoutText = dashboard?.sidebar.logout_text ?? "";

  return (
    <aside
      className={cn(
        "flex min-h-screen w-full max-w-61.25 flex-col border-r border-[#dfe5f1] bg-[#f3f5f9] px-4 py-5",
        className,
      )}
    >
      <div className="rounded-2xl bg-transparent px-2">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#2a56d3] text-white shadow-[0_10px_22px_rgba(42,86,211,0.3)]">
            <Wrench className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            {loading ? (
              <>
                <div className="h-4 w-36 rounded bg-slate-200/80 dark:bg-slate-700 animate-pulse" />
                <div className="mt-1 h-3 w-24 rounded bg-slate-200/80 dark:bg-slate-700 animate-pulse" />
              </>
            ) : (
              <>
                <p className="truncate text-[14px] font-extrabold leading-none text-[#1f4398]">
                  {brandTitle}
                </p>
                <p className="mt-1 truncate text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7c8ba7]">
                  {brandSubtitle}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      <nav className="mt-8 space-y-1.5 px-1">
        {loading
          ? Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="h-10 rounded-xl bg-slate-200/80 dark:bg-slate-700 animate-pulse px-3"
              />
            ))
          : menuItems.map(({ label, href, icon_key }) => {
              const active = isActivePath(pathname, href);
              const isVerificationRow =
                href === "/espace-artisan/verificationi_B3";
              const Icon = iconByKey[icon_key] ?? LayoutGrid;

              return (
                <Link
                  key={href}
                  href={href}
                  onClick={onNavigate}
                  className={cn(
                    "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold transition-colors",
                    active
                      ? "bg-[#2a56d3] text-white"
                      : "text-[#4d5f7d] hover:bg-white hover:text-[#21479f]",
                  )}
                >
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      active
                        ? "text-white"
                        : "text-[#566983] group-hover:text-[#21479f]",
                    )}
                  />
                  <span className="truncate">{label}</span>
                  {isVerificationRow ? (
                    <span
                      className={cn(
                        "ml-auto rounded-full px-2 py-0.5 text-[10px] font-bold",
                        verificationStatus === "approved" &&
                          "bg-[#dcfce7] text-[#166534]",
                        verificationStatus === "pending" &&
                          "bg-[#fef3c7] text-[#92400e]",
                        verificationStatus === "rejected" &&
                          "bg-[#fee2e2] text-[#b91c1c]",
                        !verificationStatus && "bg-[#e2e8f0] text-[#334155]",
                      )}
                    >
                      {verificationHint(verificationStatus)}
                    </span>
                  ) : null}
                </Link>
              );
            })}
      </nav>

      <div className="mt-auto border-t border-[#d7deeb] pt-4">
        {loading ? (
          <div className="space-y-3 px-1">
            <div className="h-11 w-full rounded-xl bg-slate-200/80 dark:bg-slate-700 animate-pulse" />
            <div className="mt-2 h-10 w-full rounded-xl bg-slate-200/80 dark:bg-slate-700 animate-pulse" />
            <div className="h-10 w-full rounded-xl bg-slate-200/80 dark:bg-slate-700 animate-pulse" />
          </div>
        ) : (
          <>
            <Link
              href={availabilityHref}
              onClick={onNavigate}
              className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#ff7300] px-4 text-[15px] font-extrabold text-white shadow-[0_8px_18px_rgba(255,115,0,0.28)] transition-colors hover:bg-[#ea6900]"
            >
              {availabilityText.replace("Disponibilite", "Disponibilité")}
            </Link>

            <div className="mt-4 space-y-1 px-1">
              <Link
                href={helpHref}
                onClick={onNavigate}
                className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-[#4d5f7d] transition-colors hover:bg-white hover:text-[#21479f]"
              >
                <CircleHelp className="h-5 w-5" />
                {helpText}
              </Link>

              <form action={logoutAndRedirect}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold text-[#d91c1c] transition-colors hover:bg-white"
                >
                  <LogOut className="h-5 w-5" />
                  {logoutText}
                </button>
              </form>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}
