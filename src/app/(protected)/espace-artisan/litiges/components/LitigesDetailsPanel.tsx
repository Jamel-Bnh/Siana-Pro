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
    return <div className="hidden lg:flex w-full flex-col gap-4"></div>;
  }

  const { proofs, timeline } = currentLitige;

  return (
    <div className="hidden w-full flex-col gap-4 lg:flex">
      <div className="flex flex-col rounded-4xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.06)]">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-[15px] font-semibold text-slate-950">Preuves ({proofs.count})</h3>
          <button className="text-xs font-semibold text-[#1d5be3] hover:underline">Tout voir</button>
        </div>

        <div className="mb-4 grid grid-cols-2 gap-2.5">
          {proofs.images.map((img) => (
            <div key={img.id} className="group relative aspect-square cursor-pointer overflow-hidden rounded-xl bg-slate-100">
              <Image src={img.url} alt="Preuve" fill className="object-cover transition-transform group-hover:scale-105" />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity group-hover:opacity-100">
                <ImageIcon className="text-white" size={20} />
              </div>
            </div>
          ))}
        </div>

        <div className="mb-5 flex flex-col gap-2">
          {proofs.documents.map((doc) => (
            <div key={doc.id} className="flex cursor-pointer items-center justify-between rounded-xl border border-slate-100 p-3 transition-colors hover:bg-slate-50">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#fff4ef] text-[#ff6b4a]">
                  <FileText size={20} />
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-slate-900">{doc.name}</span>
                  <span className="text-[10px] text-slate-500">{doc.size} • {doc.date}</span>
                </div>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <Download size={18} />
              </button>
            </div>
          ))}
        </div>

        <button className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-200 py-3 text-sm font-semibold text-slate-500 transition-colors hover:border-[#1d5be3] hover:bg-[#f3f7ff] hover:text-[#1d5be3]">
          <Plus size={18} />
          Ajouter une preuve
        </button>
      </div>

      <div className="flex flex-col rounded-4xl border border-slate-200/80 bg-white p-5 shadow-[0_12px_34px_rgba(15,23,42,0.06)]">
        <h3 className="mb-5 text-[15px] font-semibold text-slate-950">Statut du litige</h3>

        <div className="relative flex flex-col gap-6 pl-4">
          <div className="absolute bottom-6 left-6 top-2 w-0.5 bg-slate-100" />

          {timeline.map((stepItem) => {
            const isCompleted = stepItem.status === "completed";
            const isCurrent = stepItem.status === "current";
            
            return (
              <div key={stepItem.id} className="relative flex items-start gap-4">
                <div className="relative z-10 flex h-5 w-5 shrink-0 items-center justify-center bg-white">
                  {isCompleted ? (
                    <CheckCircle2 size={20} className="text-[#1d5be3]" />
                  ) : isCurrent ? (
                    <Loader2 size={18} className="animate-spin text-[#1d5be3]" />
                  ) : (
                    <Circle size={18} className="text-slate-300" />
                  )}
                </div>
                <div className="-mt-0.5 flex flex-col">
                  <span className={clsx("text-sm font-semibold", isCompleted || isCurrent ? "text-slate-900" : "text-slate-400")}>
                    {stepItem.step}
                  </span>
                  <span className={clsx("text-[11px]", isCurrent ? "font-medium text-[#1d5be3]" : "text-slate-500")}>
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