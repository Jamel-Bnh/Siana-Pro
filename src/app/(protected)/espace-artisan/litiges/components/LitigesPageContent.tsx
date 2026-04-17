"use client";

import LitigesHeader from "./LitigesHeader";
import { useArtisanLitiges } from "../hooks/useArtisanLitiges";
import LitigesList from "./LitigesList";

export default function LitigesPageContent() {
  const { disputes, loading, error } = useArtisanLitiges();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1200px] rounded-[28px] bg-[#f4f7fd] p-6">
        <LitigesHeader total={disputes.length} />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        <LitigesList disputes={disputes} loading={loading} />
      </div>
    </section>
  );
}
