"use client";

import React from "react";
import StatistiqueHeader from "./StatistiqueHeader";
import StatistiqueRevenueChart from "./StatistiqueRevenueChart";
import StatistiqueTopServices from "./StatistiqueTopServices";
import StatistiquePerformanceSidebar from "./StatistiquePerformanceSidebar";
import StatistiqueTopPageHeader from "./StatistiqueTopPageHeader";
import { useArtisanStatistique } from "../hooks/useArtisanStatistique";

export default function StatistiquePageContent() {
  const { data, loading, error } = useArtisanStatistique();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#f8fbfe] font-sans">
      <StatistiqueTopPageHeader />

      <div className="mx-auto w-full max-w-[1400px] p-6 lg:p-8 flex flex-col gap-6">
        
        {error && (
          <div className="my-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {error}
          </div>
        )}

        <StatistiqueHeader 
          summary={data?.summary} 
          loading={loading} 
        />

        {!loading && data && (
          <div className="flex flex-col xl:flex-row gap-6 mt-2">
            <div className="flex-1 min-w-0">
              <StatistiqueRevenueChart 
                chart={data.chart}
              />
            </div>
            
            <div className="w-full xl:w-[360px] 2xl:w-[400px] shrink-0">
              <StatistiquePerformanceSidebar 
                performance={data.performance}
              />
            </div>
          </div>
        )}

        {!loading && data && (
          <div className="w-full mt-2">
            <StatistiqueTopServices 
              topServices={data.top_services}
            />
          </div>
        )}
      </div>
    </section>
  );
}
