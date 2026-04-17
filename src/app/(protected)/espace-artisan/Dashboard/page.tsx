"use client";

import NavBar from "./components/navBar";
import SideBar from "./components/sideBar";
import Status from "./components/status";
import { usePartnerDashboard } from "./hooks/dashboard";

export default function DashboardPage() {
  const { dashboard, loading, error, reload } = usePartnerDashboard();

  return (
    <div className="flex min-h-screen bg-[#edf1f8]">
      <SideBar dashboard={dashboard} loading={loading} />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <NavBar />
        <Status
          dashboard={dashboard}
          loading={loading}
          error={error}
          onRetry={reload}
        />
      </div>
    </div>
  );
}
