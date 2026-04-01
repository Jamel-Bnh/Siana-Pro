import { redirect } from "next/navigation";

import { getCurrentSessionUser } from "@/lib/auth-session";
import { SessionUserProvider } from "@/components/auth/SessionUserProvider";
import ProfileNavBar from "./profile/components/ProfileNavBar";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentSessionUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <SessionUserProvider user={user}>
      <div className="min-h-screen bg-[#f4f6fb]">
        <ProfileNavBar />
        <div className="w-full px-4 lg:px-8 py-6">
          {children}
        </div>
      </div>
    </SessionUserProvider>
  );
}