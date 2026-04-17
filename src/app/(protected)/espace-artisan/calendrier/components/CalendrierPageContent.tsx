"use client";

import { useArtisanCalendrier } from "../hooks/calendrier";
import CalendrierHeader from "./CalendrierHeader";
import CalendrierEventsList from "./CalendrierEventsList";

export default function CalendrierPageContent() {
  const { upcomingEvents, loading, error } = useArtisanCalendrier();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1260px] rounded-[22px] border border-[#dfe6f2] bg-[#f6f8fd] p-5">
        <CalendrierHeader totalEvents={upcomingEvents.length} />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        <CalendrierEventsList events={upcomingEvents} loading={loading} />
      </div>
    </section>
  );
}
