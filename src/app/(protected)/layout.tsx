import { redirect } from "next/navigation";

import { isAuthenticated } from "@/lib/auth";
import { SessionUserProvider } from "@/components/auth/SessionUserProvider";
import PageContainer from "@/components/layout/PageContainer";
import Navbar from "@/components/navigation/Navbar";
import { getCurrentSessionUser } from "@/lib/auth-session";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentSessionUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <SessionUserProvider user={user}>
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <PageContainer className="py-8">{children}</PageContainer>
      </div>
    </SessionUserProvider>
  );
}
