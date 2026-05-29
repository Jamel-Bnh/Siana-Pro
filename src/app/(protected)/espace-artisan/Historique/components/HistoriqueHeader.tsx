import type { HistoriqueSummary } from "../hooks/historique";
import { Download, Clock3, CheckCircle2, ArrowUpRight } from "lucide-react";

type HistoriqueHeaderProps = {
  summary: HistoriqueSummary | undefined;
  loading: boolean;
  resultCount: number;
  lastWithdrawalAt: number;
};

function formatCurrency(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) return "-";

  return new Intl.DateTimeFormat("fr-TN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(unixTimestamp * 1000));
}

export default function HistoriqueHeader({ summary, loading, resultCount, lastWithdrawalAt }: HistoriqueHeaderProps) {
  if (loading || !summary) {
    return (
      <div className="mb-6 animate-pulse">
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="h-11 w-80 rounded-xl bg-slate-200/80" />
            <div className="mt-3 h-4 w-96 rounded-xl bg-slate-200/80" />
          </div>
          <div className="h-10 w-36 rounded-2xl bg-slate-200/80" />
        </div>

        <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.9fr)_repeat(2,minmax(180px,0.8fr))]">
          <div className="h-44 rounded-[24px] bg-slate-200/80" />
          <div className="h-44 rounded-[24px] bg-slate-200/80" />
          <div className="h-44 rounded-[24px] bg-slate-200/80" />
        </div>
      </div>
    );
  }

  return (
    <div className="mb-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-[30px] font-semibold tracking-[-0.03em] text-slate-950 sm:text-[36px]">
            Historique des interventions
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-6 text-slate-500">
            Consultez et gérez vos missions passées ainsi que les statuts de paiement.
          </p>
        </div>

        <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50">
          <Download size={16} />
          Exporter (CSV)
        </button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1.9fr)_repeat(2,minmax(180px,0.8fr))]">
        <div className="relative overflow-hidden rounded-[24px] bg-[linear-gradient(135deg,#1e56df_0%,#1b4fd1_48%,#1840b7_100%)] p-6 text-white shadow-[0_16px_38px_rgba(30,86,223,0.26)] sm:p-7">
          <p className="text-[12px] font-medium uppercase tracking-[0.18em] text-white/70">
            Total encaissé (30j)
          </p>
          <p className="mt-2 text-[42px] font-semibold leading-none tracking-[-0.04em] sm:text-[52px]">
            {formatCurrency(summary.total_earned_30d)}
            <span className="ml-2 text-2xl font-semibold align-middle">TND</span>
          </p>

          <div className="mt-4 inline-flex items-center gap-1 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/90">
            <ArrowUpRight size={14} />
            +{summary.earned_trend.toFixed(0)}% par rapport au mois précédent
          </div>

          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3">
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/55">En attente</p>
              <p className="mt-1 text-[15px] font-semibold">
                {formatCurrency(summary.pending_amount)} TND
              </p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/55">Ce mois-ci</p>
              <p className="mt-1 text-[15px] font-semibold">{formatCurrency(summary.total_earned_30d)} TND</p>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/55">Dernier retrait</p>
              <p className="mt-1 text-[15px] font-semibold">{formatDate(lastWithdrawalAt)}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.06)] sm:p-6">
          <p className="text-[13px] text-slate-500">Missions terminées</p>
          <p className="mt-2 text-[38px] font-semibold leading-none tracking-[-0.04em] text-slate-950">
            {summary.completed_missions}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm text-[#2553e4]">
            <CheckCircle2 size={16} />
            <span>{summary.success_rate.toFixed(0)}% de succès</span>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-[24px] border border-slate-200/80 bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.06)] sm:p-6">
          <p className="text-[13px] text-slate-500">En attente</p>
          <p className="mt-2 text-[38px] font-semibold leading-none tracking-[-0.04em] text-slate-950">
            {formatCurrency(summary.pending_amount)} TND
          </p>
          <div className="mt-4 inline-flex items-center gap-2 text-sm text-[#ef6b3a]">
            <Clock3 size={16} />
            <span>{summary.open_invoices_count} factures ouvertes</span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[20px] border border-slate-200/80 bg-white px-4 py-4 shadow-[0_12px_34px_rgba(15,23,42,0.06)] sm:px-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
              <span className="text-slate-400">📅</span>
              Derniers 30 jours
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
              <span className="text-slate-400">⚲</span>
              Toutes les catégories
            </button>
            <button className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-sm hover:bg-slate-50">
              <span className="text-slate-400">☰</span>
              Tous les statuts
            </button>
          </div>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4b67aa]">
            Affichage de {resultCount} résultats
          </p>
        </div>
      </div>
    </div>
  );
}
