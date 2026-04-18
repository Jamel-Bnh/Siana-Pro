import React from "react";
import Image from "next/image";
import { LitigeData } from "../hooks/useArtisanLitiges";
import { Download, FileText, Image as ImageIcon, CheckCircle2, Circle, Loader2, Plus } from "lucide-react";
import clsx from "clsx";

export default function LitigesDetailsPanel({
  currentLitige,
  loading,
}: {
  currentLitige: LitigeData["current_litige"] | undefined;
  loading: boolean;
}) {
  if (loading || !currentLitige) {
    return <div className="hidden lg:flex w-full flex-col gap-6 lg:w-[320px] 2xl:w-[380px]"></div>;
  }

  const { proofs, timeline } = currentLitige;

  return (
    <div className="hidden lg:flex w-full flex-col gap-6 lg:w-[320px] 2xl:w-[380px]">
      {/* Preuves */}
      <div className="flex flex-col rounded-2xl bg-white shadow-sm border border-gray-100 p-5">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="font-semibold text-gray-900">Preuves ({proofs.count})</h3>
          <button className="text-xs font-semibold text-[#1d5be3] hover:underline">Tout voir</button>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2">
          {proofs.images.map((img) => (
            <div key={img.id} className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 group cursor-pointer">
              <Image src={img.url} alt="Preuve" fill className="object-cover transition-transform group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 opacity-0 transition-opacity group-hover:opacity-100 flex items-center justify-center">
                <ImageIcon className="text-white" size={20} />
              </div>
            </div>
          ))}
        </div>

        <div className="mb-5 flex flex-col gap-2">
          {proofs.documents.map((doc) => (
            <div key={doc.id} className="flex items-center justify-between rounded-xl border border-gray-100 p-3 hover:bg-gray-50 cursor-pointer">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
                  <FileText size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-900">{doc.name}</span>
                  <span className="text-[10px] text-gray-500">{doc.size} • {doc.date}</span>
                </div>
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <Download size={18} />
              </button>
            </div>
          ))}
        </div>

        <button className="hover:bg-blue-50 hover:text-[#1d5be3] hover:border-[#1d5be3] flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-gray-200 py-3 text-sm font-semibold text-gray-500 transition-colors">
          <Plus size={18} />
          Ajouter une preuve
        </button>
      </div>

      {/* Statut du litige */}
      <div className="flex flex-col rounded-2xl bg-white shadow-sm border border-gray-100 p-5">
        <h3 className="mb-5 font-semibold text-gray-900">Statut du litige</h3>

        <div className="relative flex flex-col gap-6 pl-4">
          {/* Vertical Line */}
          <div className="absolute left-6 top-2 bottom-6 w-0.5 bg-gray-100" />

          {timeline.map((stepItem) => {
            const isCompleted = stepItem.status === "completed";
            const isCurrent = stepItem.status === "current";
            
            return (
              <div key={stepItem.id} className="relative flex items-start gap-4">
                <div className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center bg-white">
                  {isCompleted ? (
                    <CheckCircle2 size={20} className="text-emerald-500" />
                  ) : isCurrent ? (
                    <Loader2 size={18} className="animate-spin text-[#1d5be3]" />
                  ) : (
                    <Circle size={18} className="text-gray-300" />
                  )}
                </div>
                <div className="flex flex-col mt-[-2px]">
                  <span className={clsx("text-sm font-semibold", isCompleted || isCurrent ? "text-gray-900" : "text-gray-400")}>
                    {stepItem.step}
                  </span>
                  <span className={clsx("text-[11px]", isCurrent ? "text-[#1d5be3] font-medium" : "text-gray-500")}>
                    {stepItem.date}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}