import { Activity, Clock, Users, ThumbsUp } from "lucide-react";
import type { StatistiquePerformance } from "../hooks/useArtisanStatistique";

type StatistiquePerformanceSidebarProps = {
  performance: StatistiquePerformance;
};

export default function StatistiquePerformanceSidebar({ performance }: StatistiquePerformanceSidebarProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-[24px] bg-[#1d5be3] p-8 text-white shadow-lg">
      <div>
        <div className="mb-8 flex items-center gap-3">
          <div className="rounded-full bg-white/20 p-2.5">
            <Activity className="h-5 w-5" />
          </div>
          <h2 className="text-xl font-bold tracking-wide">Performance</h2>
        </div>

        <div className="space-y-8">
          <div className="flex items-start justify-between border-b border-white/20 pb-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">Réactivité moyenne</p>
              <p className="mt-1 text-[38px] font-extrabold leading-none">{performance.response_time}</p>
            </div>
            <Clock className="mt-1 h-5 w-5 text-white/60" />
          </div>

          <div className="flex items-start justify-between border-b border-white/20 pb-4 relative group">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">Fidélisation</p>
              <div className="mt-1 flex items-center gap-3">
                <p className="text-[38px] font-extrabold leading-none">{performance.retention_rate}%</p>
                <span className="rounded border border-white/30 bg-white/10 px-2 py-1 text-[10px] font-bold tracking-wider">
                  Top 5%
                </span>
              </div>
            </div>
            <Users className="mt-1 h-5 w-5 text-white/60" />
          </div>

          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white/80">Satisfaction</p>
              <p className="mt-1 text-[38px] font-extrabold leading-none">{performance.satisfaction_rate}%</p>
            </div>
            <ThumbsUp className="mt-1 h-5 w-5 text-white/60" />
          </div>
        </div>
      </div>

      <div className="mt-10 rounded-[16px] bg-white/10 p-5 backdrop-blur-sm">
        <p className="text-sm font-medium leading-relaxed text-white/90">
          <span className="font-bold text-white">Conseil Pro:</span> Votre réactivité est 30% plus élevée que la
          moyenne. Continuez ainsi pour rester en tête de liste.
        </p>
      </div>
    </div>
  );
}