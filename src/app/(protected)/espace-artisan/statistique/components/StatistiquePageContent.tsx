"use client";

import React from "react";
import StatistiqueHeader from "./StatistiqueHeader";
import StatistiqueRevenueChart from "./StatistiqueRevenueChart";
import StatistiqueTopServices from "./StatistiqueTopServices";
import StatistiquePerformanceSidebar from "./StatistiquePerformanceSidebar";
import { useArtisanStatistique } from "../hooks/useArtisanStatistique";

export default function StatistiquePageContent() {
  const { data, loading, error } = useArtisanStatistique();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6 font-sans">
      <div className="mx-auto w-full max-w-[1400px] flex flex-col xl:flex-row gap-6">
        
        {/* Main Content (Left) */}
        <div className="flex flex-1 flex-col rounded-[28px] bg-[#f4f7fd] p-6 lg:p-8">
          <StatistiqueHeader 
            summary={data?.summary} 
            loading={loading} 
          />

          {error && (
            <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
              {error}
            </div>
          )}

          {!loading && data && (
            <div className="mt-8 flex flex-col gap-6">
              <StatistiqueRevenueChart 
                chart={data.chart}
              />
              <StatistiqueTopServices 
                topServices={data.top_services}
              />
            </div>
          )}
        </div>

        {/* Sidebar (Right) */}
        <div className="w-full xl:w-[320px] 2xl:w-[380px] shrink-0">
          {!loading && data && (
            <StatistiquePerformanceSidebar 
              performance={data.performance}
            />
          )}
        </div>
      </div>
    </section>
  );
}
