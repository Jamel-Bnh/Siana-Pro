import { redirect } from "next/navigation";

import { SessionUserProvider } from "@/components/auth/SessionUserProvider";
import MobileNav from "@/components/navigation/MobileNav";
import { getCurrentSessionUser } from "@/lib/auth-session";
import { DEFAULT_AUTH_REDIRECT } from "@/lib/routes";

export default async function AuthLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentSessionUser();

  if (user) {
    redirect(DEFAULT_AUTH_REDIRECT);
  }

  return (
    <SessionUserProvider user={user}>
      {children}
      <MobileNav />
    </SessionUserProvider>
  );
}
