"use client";

import NavBar from "../../Dashboard/components/navBar";
import SideBar from "../../Dashboard/components/sideBar";
import { usePartnerDashboard } from "../../Dashboard/hooks/dashboard";

type EspaceArtisanShellProps = {
  children: React.ReactNode;
};

export default function EspaceArtisanShell({ children }: EspaceArtisanShellProps) {
  const { dashboard, loading } = usePartnerDashboard();

  return (
    <div className="flex min-h-screen bg-[#edf1f8]">
      <SideBar dashboard={dashboard} loading={loading} />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <NavBar />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
