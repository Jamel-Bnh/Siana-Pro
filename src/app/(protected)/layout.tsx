import { redirect } from "next/navigation";

import { SessionUserProvider } from "@/components/auth/SessionUserProvider";
import PageContainer from "@/components/layout/PageContainer";
import ProtectedNavbar from "@/components/navigation/ProtectedNavbar";
import { isAuthenticated } from "@/lib/auth";
import { getCurrentSessionUser } from "@/lib/auth-session";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const authed = await isAuthenticated();
  const user = await getCurrentSessionUser();

  if (!authed) {
    redirect("/login");
  }

  return (
    <SessionUserProvider user={user}>
      <div className="min-h-screen bg-gray-50">
        <ProtectedNavbar />
        <PageContainer className="py-8">{children}</PageContainer>
      </div>
    </SessionUserProvider>
  );
}
