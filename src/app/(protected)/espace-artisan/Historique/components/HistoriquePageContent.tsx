"use client";

import HistoriqueHeader from "./HistoriqueHeader";
import { useArtisanHistorique } from "../hooks/historique";
import HistoriqueTable from "./HistoriqueTable";
import { HelpCircle, ArrowRight } from "lucide-react";

export default function HistoriquePageContent() {
  const { historyRows, summary, insights, loading, error } = useArtisanHistorique();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[radial-gradient(circle_at_top,_#f7f9ff_0%,_#eef2fb_52%,_#e7edf7_100%)] px-4 py-4 sm:px-6 sm:py-6">
      <div className="mx-auto w-full max-w-[1280px]">
        <HistoriqueHeader
          summary={summary}
          loading={loading}
          resultCount={insights.resultCount}
          lastWithdrawalAt={insights.lastWithdrawalAt}
        />

        {error ? (
          <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 shadow-sm">{error}</div>
        ) : null}

        <HistoriqueTable rows={historyRows} loading={loading} />

        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,0.72fr)]">
          <div className="rounded-[24px] bg-[linear-gradient(135deg,#1a2440_0%,#1d2a55_48%,#173a8a_100%)] p-6 text-white shadow-[0_16px_36px_rgba(14,20,36,0.18)] sm:p-7">
            <h3 className="max-w-xl text-[24px] font-semibold tracking-[-0.03em] sm:text-[28px]">
              Besoin d&apos;une assistance comptable ?
            </h3>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-white/70 sm:text-[15px]">
              Simulez votre revenu net, vérifiez vos commissions et préparez vos retraits plus rapidement depuis votre historique.
            </p>

            <button className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-[#2553e4] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(37,83,228,0.28)] transition-colors hover:bg-[#1f49c7]">
              Accéder aux outils
              <ArrowRight size={16} />
            </button>
          </div>

          <div className="flex flex-col items-center justify-center rounded-[24px] border border-slate-200/80 bg-[#f7f9ff] p-6 text-center shadow-[0_12px_34px_rgba(15,23,42,0.06)]">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#2553e4] shadow-sm">
              <HelpCircle size={22} />
            </div>
            <h3 className="mt-4 text-[20px] font-semibold text-slate-950">Centre d&apos;aide</h3>
            <p className="mt-2 max-w-xs text-sm leading-6 text-slate-500">
              Question sur vos paiements ou le statut d&apos;une mission ? Consultez la FAQ pour obtenir une réponse rapide.
            </p>
            <button className="mt-5 text-sm font-semibold text-[#2553e4] hover:underline">
              Consulter la FAQ
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
