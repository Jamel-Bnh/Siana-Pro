import type { HistoriqueSummary } from "../hooks/useArtisanHistorique";
import { TrendingUp, CheckCircle, Clock } from "lucide-react";

type HistoriqueHeaderProps = {
  summary: HistoriqueSummary | undefined;
  loading: boolean;
};

export default function HistoriqueHeader({ summary, loading }: HistoriqueHeaderProps) {
  if (loading || !summary) {
    return (
      <div className="mb-6 animate-pulse">
        <div className="h-10 w-64 rounded-md bg-gray-200" />
        <div className="mt-2 h-4 w-48 rounded-md bg-gray-200" />
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-28 rounded-2xl bg-gray-200" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight text-gray-900">Historique des interventions</h1>
        <p className="mt-1 text-sm text-gray-500">
          Suivez vos revenus, vos missions terminées et vos factures en attente.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Gain total */}
        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Gains ce mois</span>
            <div className="rounded-full bg-blue-50 p-2">
              <TrendingUp className="h-5 w-5 text-blue-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-gray-900">{summary.total_earned_30d.toFixed(2)} TND</div>
            <div className="mt-1 flex items-center text-sm">
              <span
                className={`font-medium ${summary.earned_trend >= 0 ? "text-green-600" : "text-red-600"}`}
              >
                {summary.earned_trend >= 0 ? "+" : ""}
                {summary.earned_trend.toFixed(1)}%
              </span>
              <span className="ml-2 text-gray-500">par rapport au mois précédent</span>
            </div>
          </div>
        </div>

        {/* Missions completed */}
        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">Missions terminées</span>
            <div className="rounded-full bg-green-50 p-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-gray-900">{summary.completed_missions}</div>
            <div className="mt-1 text-sm text-gray-500">
              <span className="font-medium text-green-600">{summary.success_rate.toFixed(1)}%</span> taux de succès
            </div>
          </div>
        </div>

        {/* Pending payments */}
        <div className="flex flex-col justify-between rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-500">En attente de paiement</span>
            <div className="rounded-full bg-orange-50 p-2">
              <Clock className="h-5 w-5 text-orange-600" />
            </div>
          </div>
          <div className="mt-4">
            <div className="text-2xl font-bold text-gray-900">{summary.pending_amount.toFixed(2)} TND</div>
            <div className="mt-1 text-sm text-gray-500">
              <span className="font-medium text-orange-600">{summary.open_invoices_count}</span> factures en cours
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
