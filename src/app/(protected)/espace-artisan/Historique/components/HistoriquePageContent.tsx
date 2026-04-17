"use client";

import HistoriqueHeader from "./HistoriqueHeader";
import { useArtisanHistorique } from "../hooks/useArtisanHistorique";
import HistoriqueTable from "./HistoriqueTable";

export default function HistoriquePageContent() {
  const { historyRows, summary, loading, error } = useArtisanHistorique();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1200px] rounded-[28px] bg-[#f4f7fd] p-6">
        <HistoriqueHeader summary={summary} loading={loading} />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        <HistoriqueTable rows={historyRows} loading={loading} />
      </div>
    </section>
  );
}
