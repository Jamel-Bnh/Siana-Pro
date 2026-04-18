"use client";

import React from "react";
import LitigesHeader from "./LitigesHeader";
import LitigesSidebar from "./LitigesSidebar";
import LitigesChatArea from "./LitigesChatArea";
import LitigesDetailsPanel from "./LitigesDetailsPanel";
import { useArtisanLitiges } from "../hooks/useArtisanLitiges";

export default function LitigesPageContent() {
  const { data, loading, error } = useArtisanLitiges();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6 font-sans">
      <div className="mx-auto w-full max-w-[1600px] rounded-[28px] bg-[#f4f7fd] p-6">
        <LitigesHeader />

        {error && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <div className="flex flex-col lg:flex-row gap-6 mt-6 min-h-[600px] lg:h-[calc(100dvh-240px)] max-h-[850px]">
          <LitigesSidebar 
            litiges={data?.active_litiges} 
            resolutionRate={data?.resolution_rate}
            loading={loading}
          />
          
          <LitigesChatArea 
            currentLitige={data?.current_litige} 
            loading={loading}
          />
          
          <LitigesDetailsPanel 
            currentLitige={data?.current_litige} 
            loading={loading}
          />
        </div>
      </div>
    </section>
  );
}