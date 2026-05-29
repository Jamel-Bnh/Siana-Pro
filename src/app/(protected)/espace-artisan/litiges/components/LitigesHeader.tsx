import React from "react";
import { AlertCircle } from "lucide-react";

export default function LitigesHeader() {
  return (
    <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start md:gap-6">
      <div className="max-w-3xl">
        <h1 className="text-[28px] font-semibold tracking-[-0.03em] text-slate-950 sm:text-[32px]">Centre de Litiges</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-6 text-slate-500">
          Gérez vos différends en toute transparence. Nos médiateurs vous accompagnent pour une résolution équitable.
        </p>
      </div>

      <button className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#1652d6] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_24px_rgba(22,82,214,0.28)] transition-transform hover:-translate-y-0.5 hover:bg-[#1249c4] focus:outline-none md:mt-0">
        <AlertCircle size={18} strokeWidth={2.25} />
        Signaler un problème
      </button>
    </div>
  );
}