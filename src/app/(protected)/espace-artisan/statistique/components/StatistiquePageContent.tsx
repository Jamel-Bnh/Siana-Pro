"use client";

import StatistiqueHeader from "./StatistiqueHeader";
import { useArtisanStatistique } from "../hooks/useArtisanStatistique";
import StatistiqueSummaryGrid from "./StatistiqueSummaryGrid";

export default function StatistiquePageContent() {
  const { metrics, loading, error } = useArtisanStatistique();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1200px] rounded-[28px] bg-[#f4f7fd] p-6">
        <StatistiqueHeader />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        <StatistiqueSummaryGrid metrics={metrics} loading={loading} />
      </div>
    </section>
  );
}
