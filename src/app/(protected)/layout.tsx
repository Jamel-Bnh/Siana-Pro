import { redirect } from "next/navigation";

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
      {children}
    </div>
  );
}
