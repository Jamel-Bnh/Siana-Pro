import { redirect } from "next/navigation";

import { getCurrentSessionUser } from "@/lib/auth-session";
import { SessionUserProvider } from "@/components/auth/SessionUserProvider";

export default async function ProtectedLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const user = await getCurrentSessionUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <SessionUserProvider user={user}>
      {/* Global Navbar is rendered by the root layout — no second Navbar here */}
      <div className="min-h-screen bg-[#f4f6fb]">
        <div className="w-full px-6 lg:px-10 py-8">
          {children}
        </div>
      </div>
    </SessionUserProvider>
  );
}