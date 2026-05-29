"use client";

import React from "react";
import LitigesHeader from "./LitigesHeader";
import LitigesSidebar from "./LitigesSidebar";
import LitigesChatArea from "./LitigesChatArea";
import LitigesDetailsPanel from "./LitigesDetailsPanel";
import { useArtisanLitiges } from "../hooks/useArtisanLitiges";

// Cette fonction affiche la page principale des Litiges
// C'est comme un puzzle où on assemble plusieurs pièces (Header, Sidebar, Chat)
export default function LitigesPageContent() {
  const { data, loading, error } = useArtisanLitiges();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[radial-gradient(circle_at_top,_#f7f9ff_0%,_#eef3fb_48%,_#e9eef7_100%)] px-4 py-4 font-sans sm:px-6 sm:py-6">
      <div className="mx-auto w-full max-w-[1550px] px-0 py-0 sm:px-0 sm:py-0">
        <LitigesHeader />

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="mt-6 grid min-h-[680px] gap-4 lg:grid-cols-[300px_minmax(0,1fr)_320px] xl:grid-cols-[320px_minmax(0,1fr)_340px] xl:gap-5">
          <LitigesSidebar
            litiges={data?.active_litiges}
            resolutionRate={data?.resolution_rate}
            loading={loading}
          />

          <LitigesChatArea currentLitige={data?.current_litige} loading={loading} />

          <LitigesDetailsPanel currentLitige={data?.current_litige} loading={loading} />
        </div>
      </div>
    </section>
  );
}