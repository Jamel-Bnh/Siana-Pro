import { redirect } from "next/navigation";

import PageContainer from "@/components/layout/PageContainer";
import { isAuthenticated } from "@/lib/auth";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const authed = await isAuthenticated();

  if (!authed) {
    redirect("/login");
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <PageContainer className="py-8">{children}</PageContainer>
    </div>
  );
}
