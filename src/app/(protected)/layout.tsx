import { redirect } from "next/navigation";

import { getCurrentSessionUser } from "@/lib/auth-session";
import { SessionUserProvider } from "@/components/auth/SessionUserProvider";
import MobileNav from "@/components/navigation/MobileNav";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentSessionUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <SessionUserProvider user={user}>
      <div className="min-h-screen bg-[#f4f6fb]">{children}</div>
      <MobileNav />
    </SessionUserProvider>
  );
}
