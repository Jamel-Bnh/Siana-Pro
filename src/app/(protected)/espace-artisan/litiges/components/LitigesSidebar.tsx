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
    <div className="flex w-full flex-col gap-6 lg:w-[320px] 2xl:w-[380px]">
      <div className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 border-b border-gray-100 p-5">
          <List className="h-5 w-5 text-gray-500" />
          <h2 className="font-semibold text-gray-900">Litiges Actifs</h2>
        </div>

        <div className="flex flex-1 flex-col p-3 gap-2 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-sm text-gray-500">Chargement...</div>
          ) : litiges?.length === 0 ? (
            <div className="p-4 text-center text-sm text-gray-500">Aucun litige actif.</div>
          ) : (
            litiges?.map((litige, index) => (
              <div
                key={litige.id}
                className={clsx(
                  "cursor-pointer rounded-xl border p-4 transition-colors",
                  index === 0 ? "border-[#1d5be3] bg-[#f4f7fd]" : "border-transparent bg-transparent hover:bg-gray-50"
                )}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-500">{litige.id}</span>
                  <span
                    className={clsx(
                      "rounded-full px-2 py-0.5 text-[10px] font-bold tracking-widest",
                      litige.status_color === "blue" && "bg-blue-100 text-blue-700",
                      litige.status_color === "yellow" && "bg-orange-100 text-orange-700",
                      litige.status_color === "green" && "bg-emerald-100 text-emerald-700"
                    )}
                  >
                    {litige.status}
                  </span>
                </div>
                <h3 className="mb-2 text-sm font-semibold text-gray-900 line-clamp-1">{litige.title}</h3>
                
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2">
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-gray-200 text-[10px] font-bold text-gray-600">
                      {litige.client_name.charAt(0)}
                    </div>
                    <span className="text-xs font-medium text-gray-600">{litige.client_name}</span>
                  </div>
                  <span className="text-xs text-gray-400">{litige.last_message_time}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="relative overflow-hidden rounded-2xl bg-[#1d5be3] p-6 text-white shadow-md">
        <div className="relative z-10">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-white/90">TAUX DE RÉSOLUTION</h3>
            <CheckCircle2 className="h-5 w-5 text-white/80" />
          </div>
          <div className="mt-4">
            <span className="text-4xl font-bold">{loading ? "..." : resolutionRate}%</span>
          </div>
          <p className="mt-2 text-sm text-white/80">Affiché sur votre profil client</p>
        </div>
        <div className="absolute -right-4 -top-8 z-0 h-32 w-32 rounded-full border-[16px] border-white/10" />
      </div>
    </div>
  );
}