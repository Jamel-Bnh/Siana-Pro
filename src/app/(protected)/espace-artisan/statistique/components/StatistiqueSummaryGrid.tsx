import StatistiqueMetricCard from "./StatistiqueMetricCard";

type StatistiqueSummaryGridProps = {
  metrics: {
    totalRevenue: number;
    completedOrders: number;
    totalOrders: number;
    completionRate: number;
    performanceScore: number;
    urgentMissions: number;
  };
  loading: boolean;
};

export default function StatistiqueSummaryGrid({ metrics, loading }: StatistiqueSummaryGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      <StatistiqueMetricCard
        title="Chiffre d'affaires"
        value={`${loading ? "..." : Math.round(metrics.totalRevenue)} TND`}
        highlighted
      />

      <StatistiqueMetricCard
        title="Interventions"
        value={loading ? "..." : metrics.completedOrders}
        helper={`sur ${loading ? "..." : metrics.totalOrders} missions`}
      />

      <StatistiqueMetricCard
        title="Taux de succes"
        value={`${loading ? "..." : metrics.completionRate}%`}
        helper={`Score: ${loading ? "..." : metrics.performanceScore}/5`}
      />

      <StatistiqueMetricCard
        title="Missions urgentes"
        value={loading ? "..." : metrics.urgentMissions}
        className="md:col-span-2 xl:col-span-3"
      />
    </div>
  );
}
