import type { ChartData } from "../hooks/useArtisanStatistique";

type StatistiqueRevenueChartProps = {
  chart: ChartData[];
};

export default function StatistiqueRevenueChart({ chart }: StatistiqueRevenueChartProps) {
  // Find max value to determine height scale
  const maxValue = Math.max(...chart.map((c) => c.value), 1); // prevent division by zero

  return (
    <div className="flex h-full flex-col rounded-[24px] border border-[#e5e7eb] bg-white p-6 shadow-sm">
      <div className="flex items-center justify-between border-b border-gray-100 pb-6">
        <div>
          <h2 className="text-xl font-extrabold text-[#0f172a]">Évolution des revenus</h2>
          <p className="mt-1 text-sm font-semibold text-[#64748b]">Tendances mensuelles sur l&apos;année fiscale</p>
        </div>
        <div className="rounded-full bg-[#f1f5f9] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748b]">
          Année 2023
        </div>
      </div>

      <div className="mt-8 flex h-[280px] items-end justify-between gap-2 px-1 sm:gap-4 md:px-4">
        {chart.map((month, index) => {
          const heightPercent = (month.value / maxValue) * 100;
          return (
            <div key={index} className="group relative flex h-full w-full flex-col items-center justify-end">
              {/* Tooltip */}
              <div className="pointer-events-none absolute -top-12 z-10 scale-0 whitespace-nowrap rounded-[8px] bg-[#1e293b] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:scale-100 group-hover:opacity-100">
                {month.value.toLocaleString("fr-FR")} TND
                <div className="absolute -bottom-1 left-1/2 -ml-1 border-4 border-transparent border-t-[#1e293b]"></div>
              </div>
              <div
                className="w-full max-w-[36px] rounded-t-[8px] bg-[#1d5be3] transition-all duration-500 ease-out hover:bg-[#1546b5]"
                style={{ height: `${Math.max(heightPercent, 2)}%` }} // 2% minimum for visibility
              />
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex items-center justify-between pt-4 px-1 md:px-4">
        {chart.map((month, index) => (
          <div key={index} className="w-full text-center text-[10px] font-bold tracking-widest uppercase text-[#94a3b8]">
            {month.label}
          </div>
        ))}
      </div>
    </div>
  );
}