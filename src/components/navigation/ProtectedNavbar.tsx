"use client";

import Link from "next/link";

import { logoutAndRedirect } from "@/app/(auth)/actions";
import { useSessionUser } from "@/components/auth/SessionUserProvider";
import PageContainer from "@/components/layout/PageContainer";
import UserAccountMenu from "@/components/navigation/UserAccountMenu";

export default function ProtectedNavbar() {
  const user = useSessionUser();

  return (
    <header className="border-b border-gray-200 bg-white">
      <PageContainer className="flex h-16 items-center justify-between">
        <nav className="flex items-center gap-6">
          <Link href="/dashboard" className="text-sm font-semibold text-gray-900">
            Dashboard
          </Link>
          <Link href="/settings" className="text-sm font-medium text-gray-600 hover:text-gray-900">
            Settings
          </Link>
        </nav>

        {user ? (
          <UserAccountMenu />
        ) : (
          <form action={logoutAndRedirect}>
            <button
              type="submit"
              className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-black"
            >
              Logout
            </button>
          </form>
        )}
      </PageContainer>
    </header>
  );
}
