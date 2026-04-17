"use client";

import Status from "./components/status";
import { usePartnerDashboard } from "./hooks/dashboard";

export default function DashboardPage() {
  const { dashboard, loading, error, reload } = usePartnerDashboard();

  return (
    <Status
      dashboard={dashboard}
      loading={loading}
      error={error}
      onRetry={reload}
    />
  );
}
