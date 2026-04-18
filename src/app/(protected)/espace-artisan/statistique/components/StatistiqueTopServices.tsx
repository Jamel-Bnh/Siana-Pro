import type { TopService } from "../hooks/useArtisanStatistique";
import { formatNumberWithSpaces } from "./statistique.helpers";

type StatistiqueTopServicesProps = {
  topServices: TopService[];
};

export default function StatistiqueTopServices({ topServices }: StatistiqueTopServicesProps) {
  return (
    <div className="mt-6 rounded-[24px] border border-[#e5e7eb] bg-white p-8 shadow-sm">
      <div className="mb-8 flex items-center justify-between border-b border-gray-100 pb-6">
        <div>
          <h2 className="text-xl font-extrabold text-[#0f172a]">Services les plus demandés</h2>
          <p className="mt-1 text-sm font-semibold text-[#64748b]">Analyse de la répartition de votre activité</p>
        </div>
        <button className="text-[11px] font-extrabold tracking-[0.1em] text-[#1d5be3] transition hover:text-[#1546b5]">
          DÉTAILS PAR SERVICE
        </button>
      </div>

      {topServices.length === 0 ? (
        <div className="py-6 text-center text-sm font-semibold text-[#64748b]">Aucun service n&apos;a encore été réservé.</div>
      ) : (
        <div className="grid gap-8 md:grid-cols-4">
          {topServices.map((service, index) => (
            <div key={index} className="flex flex-col md:border-r md:border-[#f1f5f9] md:pr-8 last:md:border-0 last:md:pr-0">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[15px] font-extrabold text-[#0f172a]">{service.name}</span>
                <span className="text-[15px] font-bold text-[#1d5be3]">{Math.round(service.percentage)}%</span>
              </div>
              <div className="mb-5 h-[10px] w-full overflow-hidden rounded-full bg-[#f1f5f9]">
                <div
                  className="h-full rounded-full bg-[#1d5be3] transition-all duration-500 ease-out"
                  style={{ width: `${service.percentage}%` }}
                />
              </div>
              <p className="text-[11px] font-extrabold tracking-widest text-[#64748b] uppercase">
                {formatNumberWithSpaces(service.revenue)} TND
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}