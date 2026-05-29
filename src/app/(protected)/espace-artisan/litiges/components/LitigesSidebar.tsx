import React from "react";
import { LitigeData } from "../hooks/useArtisanLitiges";
import { List, CheckCircle2 } from "lucide-react";
import clsx from "clsx";

export default function LitigesSidebar({
  litiges,
  resolutionRate,
  loading,
}: {
  litiges: LitigeData["active_litiges"] | undefined;
  resolutionRate: number | undefined;
  loading: boolean;
}) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-1 flex-col overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_12px_34px_rgba(15,23,42,0.06)]">
        <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-4">
          <List className="h-5 w-5 text-[#1d5be3]" />
          <h2 className="text-[15px] font-semibold text-slate-950">Litiges Actifs</h2>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-3 py-3">
          {loading ? (
            <div className="p-4 text-center text-sm text-gray-500">Chargement...</div>
          ) : litiges?.length === 0 ? (
            <div className="p-4 text-center text-sm text-gray-500">Aucun litige actif.</div>
          ) : (
            litiges?.map((litige, index) => (
              <div
                key={litige.id}
                className={clsx(
                  "cursor-pointer rounded-[16px] border p-4 transition-colors",
                  index === 0
                    ? "border-[#d9e4ff] bg-[#f3f7ff] shadow-[0_10px_22px_rgba(29,91,227,0.08)]"
                    : "border-transparent bg-transparent hover:border-slate-100 hover:bg-slate-50"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold tracking-[0.18em] text-slate-400">{litige.id}</span>
                  <span
                    className={clsx(
                      "rounded-full px-2.5 py-1 text-[9px] font-bold tracking-[0.18em]",
                      litige.status_color === "blue" && "bg-[#dce7ff] text-[#1d5be3]",
                      litige.status_color === "yellow" && "bg-[#fff1dc] text-[#e07a14]",
                      litige.status_color === "green" && "bg-[#dbf5e6] text-[#14a06f]"
                    )}
                  >
                    {litige.status}
                  </span>
                </div>
                <h3 className="mt-3 line-clamp-2 text-[15px] font-semibold leading-5 text-slate-900">{litige.title}</h3>

                <div className="mt-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-600">
                      {litige.client_name.charAt(0)}
                    </div>
                    <span className="text-xs font-medium text-slate-600">{litige.client_name}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{litige.last_message_time}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-[20px] bg-[#1d5be3] px-5 py-5 text-white shadow-[0_14px_34px_rgba(29,91,227,0.28)]">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/80">TAUX DE RÉSOLUTION</h3>
            <CheckCircle2 className="h-5 w-5 text-white/80" />
          </div>
          <div className="mt-3 flex items-end gap-1">
            <span className="text-[52px] font-bold leading-none tracking-tight">{loading ? "..." : resolutionRate}</span>
            <span className="pb-1 text-2xl font-bold leading-none">%</span>
          </div>
          <p className="mt-2 text-sm text-white/75">Affiché sur votre profil client</p>
        </div>
        <div className="absolute -right-6 -top-6 z-0 h-32 w-32 rounded-full border-[18px] border-white/10" />
      </div>
    </div>
  );
}