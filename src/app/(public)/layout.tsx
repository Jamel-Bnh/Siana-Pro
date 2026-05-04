import { SessionUserProvider } from "@/components/auth/SessionUserProvider";
import MobileNav from "@/components/navigation/MobileNav";
import { getCurrentSessionUser } from "@/lib/auth-session";

export default async function PublicLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentSessionUser();

  return (
    <SessionUserProvider user={user}>
      {children}
      <MobileNav />
    </SessionUserProvider>
  );
}
