"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { logoutAction } from "@/app/(auth)/actions";
import { useSessionUser } from "@/components/auth/SessionUserProvider";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";
import { useNavigationProgress } from "@/providers/navigation-progress-provider";
import type { UserProfile } from "../hooks/useProfile";

interface ProfileNavBarProps {
  profile?: UserProfile | null;
  unreadCount?: number;
  onLogout?: () => void | Promise<void>;
}

function getRoleLabel(role?: string): string {
  return role === "partner" ? "Prestataire" : "Client Particulier";
}

export default function ProfileNavBar({
  profile = null,
  unreadCount = 0,
  onLogout,
}: ProfileNavBarProps) {
  const router = useRouter();
  const { start, done } = useNavigationProgress();
  const sessionUser = useSessionUser();

  const sessionFirstName =
    sessionUser?.firstName || sessionUser?.first_name || "";
  const sessionLastName = sessionUser?.lastName || sessionUser?.last_name || "";
  const sessionNames = `${sessionFirstName} ${sessionLastName}`.trim();

  const displayName =
    profile?.names?.trim() ||
    profile?.username ||
    sessionUser?.fullName ||
    sessionUser?.name ||
    sessionNames ||
    sessionUser?.username ||
    "";

  const avatarUrl =
    profile?.avatar ||
    sessionUser?.avatar ||
    sessionUser?.image ||
    sessionUser?.photo ||
    "";

  const sessionRoleName =
    typeof sessionUser?.role === "string"
      ? sessionUser.role
      : sessionUser?.role?.name;

  const roleLabel = getRoleLabel(
    profile?.role?.name ||
      sessionRoleName ||
      sessionUser?.type ||
      sessionUser?.userType,
  );

  async function handleLogout() {
    start();

    if (onLogout) {
      try {
        await onLogout();
      } catch {
        done();
      }
      return;
    }

    try {
      await logoutAction();
      router.replace("/login");
      router.refresh();
    } catch {
      done();
    }
  }

  return (
    <header className="w-full bg-white border-b border-gray-100">
      <div className="w-full px-6 lg:px-10 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <Image
            src={getStaticAssetUrl("/Container%20(1).png")}
            alt="Siana Pro"
            width={120}
            height={25}
            className="h-6 w-auto"
            priority
          />
        </Link>

        <div className="flex-1" />

        {/* Bell */}
        <button
          type="button"
          className="relative flex items-center justify-center w-9 h-9 text-gray-500 hover:text-gray-700 transition-colors"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.8}
              d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
            />
          </svg>
          {unreadCount > 0 && (
            <span className="absolute top-0.5 right-0.5 w-2.5 h-2.5 bg-blue-600 rounded-full border-2 border-white" />
          )}
        </button>

        {/* Avatar + name */}
        <div className="flex items-center gap-2.5">
          {avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={avatarUrl}
              alt={displayName}
              className="w-8 h-8 rounded-full object-cover border border-gray-200 shrink-0"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <svg
                className="w-4 h-4 text-blue-500"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          )}
          <div className="leading-tight">
            <p className="text-sm font-semibold text-gray-900 whitespace-nowrap">
              {displayName || "..."}
            </p>
            <p className="text-xs text-gray-400 whitespace-nowrap">
              {roleLabel}
            </p>
          </div>
        </div>

        <div className="w-px h-5 bg-gray-200" />

        {/* Logout */}
        <button
          type="button"
          onClick={() => {
            void handleLogout();
          }}
          className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-red-500 transition-colors font-medium whitespace-nowrap"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          Déconnexion
        </button>
      </div>
    </header>
  );
}
