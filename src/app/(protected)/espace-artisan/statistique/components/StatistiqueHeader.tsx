import React from "react";
import { ArrowUpRight, Star } from "lucide-react";
import { formatNumberWithSpaces, formatPercentage } from "./statistique.helpers";
import type { StatistiqueSummary } from "../hooks/useArtisanStatistique";

export default function StatistiqueHeader({
  summary,
  loading,
}: {
  summary: StatistiqueSummary | undefined;
  loading: boolean;
}) {
  if (loading || !summary) {
    return <div className="mb-6 h-[100px] animate-pulse rounded-2xl bg-gray-200" />;
  }

import React from "react";
import { ArrowUpRight, Star, StarHalf } from "lucide-react";
import { formatNumberWithSpaces, formatPercentage } from "./statistique.helpers";
import type { StatistiqueSummary } from "../hooks/useArtisanStatistique";

export default function StatistiqueHeader({
  summary,
  loading,
}: {
  summary: StatistiqueSummary | undefined;
  loading: boolean;
}) {
  if (loading || !summary) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-[140px] animate-pulse rounded-[24px] bg-gray-200" />
        ))}
      </div>
    );
  }

  // Calculate full and partial stars based on the rating out of 5
  const fullStars = Math.floor(summary.global_rating);
  const hasHalfStar = summary.global_rating % 1 !== 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="flex flex-col justify-between rounded-[24px] bg-white p-8 border border-gray-100 shadow-sm">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400">CA ANNUEL (2023)</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-[32px] font-black text-[#111827] leading-none">{formatNumberWithSpaces(summary.annual_revenue)}</span>
            <span className="text-xl font-black text-[#1d5be3]">TND</span>
          </div>
        </div>
        
        <div className="mt-6">
          <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
            <div 
              className="h-full rounded-full bg-[#1d5be3] transition-all"
              style={{ width: `${summary.annual_progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] font-bold text-gray-500">
            <span>Objectif: {Math.round((summary.annual_goal || 180000) / 1000)}k TND</span>
            <span className="text-gray-900">{summary.annual_progress}%</span>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[24px] bg-white p-8 border border-gray-100 shadow-sm">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400">MOIS EN COURS</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-[32px] font-black text-[#111827] leading-none">{formatNumberWithSpaces(summary.monthly_revenue)}</span>
            <span className="text-xl font-black text-[#1d5be3]">TND</span>
          </div>
        </div>

        <div className="mt-8 flex items-center gap-1 text-[#10b981]">
          <ArrowUpRight className="h-4 w-4 stroke-[3]" />
          <span className="text-[13px] font-extrabold">
            {formatPercentage(summary.monthly_growth)} vs mois dernier
          </span>
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-[24px] bg-white p-8 border border-gray-100 shadow-sm">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-widest text-gray-400">NOTE GLOBALE</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-[32px] font-black text-[#111827] leading-none">{summary.global_rating}</span>
            <span className="text-xl font-black text-gray-400">/5</span>
            <div className="ml-2 flex items-center gap-0.5 text-[#fbbf24]">
              {Array.from({ length: 5 }).map((_, i) => (
                i < fullStars ? (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ) : i === fullStars && hasHalfStar ? (
                  <StarHalf key={i} className="h-5 w-5 fill-current" />
                ) : (
                  <Star key={i} className="h-5 w-5 text-gray-200" />
                )
              ))}
            </div>
          </div>
        </div>

        <p className="mt-8 text-[11px] font-bold text-gray-400">
          Basé sur {summary.reviews_count} avis clients vérifiés
        </p>
      </div>
    </div>
  );
}
