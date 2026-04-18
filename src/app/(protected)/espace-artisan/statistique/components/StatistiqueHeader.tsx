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

  return (
    <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Vue d&apos;ensemble</h1>
        <p className="mt-1 text-sm text-gray-500">Statistiques de vos performances et revenus.</p>
        
        <div className="mt-6 flex flex-wrap items-center gap-6">
          <div>
            <p className="text-xs font-bold text-gray-400">CHIFFRE D&apos;AFFAIRES ANNUEL</p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-4xl font-black text-gray-900">{formatNumberWithSpaces(summary.annual_revenue)} TND</span>
            </div>
            <p className="mt-1 text-sm font-semibold text-gray-400">Objectif: {formatNumberWithSpaces(summary.annual_goal)} TND</p>
          </div>
          
          <div className="flex items-center gap-4 border-l border-gray-200 pl-6">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-sm font-bold text-[#1d5be3]">
              {summary.annual_progress}%
              <svg className="absolute inset-0 h-14 w-14 -rotate-90">
                <circle cx="28" cy="28" r="26" className="stroke-blue-100" strokeWidth="4" fill="none" />
                <circle 
                  cx="28" cy="28" r="26" 
                  className="stroke-[#1d5be3]" 
                  strokeWidth="4" fill="none" 
                  strokeDasharray="163" 
                  strokeDashoffset={163 - (163 * summary.annual_progress) / 100} 
                  strokeLinecap="round" 
                />
              </svg>
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400">PROGRESSION</p>
              <p className="text-sm font-semibold text-gray-600">Sur la bonne voie</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row">
        <div className="flex flex-col justify-center rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-xs font-bold text-gray-400">REVENUS CE MOIS</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">{formatNumberWithSpaces(summary.monthly_revenue)} TND</span>
            <span className="flex items-center gap-0.5 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-600">
              <ArrowUpRight size={14} />
              {formatPercentage(summary.monthly_growth)}
            </span>
          </div>
        </div>

        <div className="flex flex-col justify-center rounded-2xl bg-[#1d5be3] text-white p-5 shadow-md">
          <p className="text-xs font-bold text-white/80">NOTE GLOBALE</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-black">{summary.global_rating}</span>
            <Star className="fill-yellow-400 text-yellow-400" size={20} />
          </div>
          <p className="mt-1 text-xs text-white/80">Bas� sur {summary.reviews_count} avis</p>
        </div>
      </div>
    </div>
  );
}
