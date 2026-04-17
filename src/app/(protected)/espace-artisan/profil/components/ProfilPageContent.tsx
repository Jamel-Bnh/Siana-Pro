"use client";

import ProfilHeader from "./ProfilHeader";
import { useArtisanProfil } from "../hooks/useArtisanProfil";
import ProfilInfoCard from "./ProfilInfoCard";
import ProfilPricingCard from "./ProfilPricingCard";

export default function ProfilPageContent() {
  const { profile, pricing, highlightedPrice, loading, error } = useArtisanProfil();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1200px] rounded-[28px] bg-[#f4f7fd] p-6">
        <ProfilHeader status={profile?.status || "inconnu"} />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        {loading ? (
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
            <div className="h-64 rounded-2xl bg-white" />
            <div className="h-64 rounded-2xl bg-white" />
          </div>
        ) : (
          <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
            <ProfilInfoCard profile={profile} />
            <ProfilPricingCard highlightedPrice={highlightedPrice} pricing={pricing} />
          </div>
        )}
      </div>
    </section>
  );
}
