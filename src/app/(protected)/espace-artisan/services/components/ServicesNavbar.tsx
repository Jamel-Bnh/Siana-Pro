"use client";

import { Save } from "lucide-react";

type ServicesNavbarProps = {
  saving: boolean;
  onSave: () => void;
};

export default function ServicesNavbar({
  saving,
  onSave,
}: ServicesNavbarProps) {
  return (
    <div className="mb-6 flex w-full flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div className="w-full min-w-0">
        <h1 className="text-2xl font-bold leading-none tracking-[-0.02em] text-[#101828] sm:text-[42px]">
          Gestion des Services
        </h1>
        <p className="mt-1 text-sm font-medium text-[#48629f] sm:text-[16px]">
          Configurez vos competences, tarifs et zones de mobilite.
        </p>
      </div>

      <div className="w-full sm:w-auto">
        <button
          type="button"
          disabled={saving}
          onClick={onSave}
          className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-[12px] bg-[#2057c9] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(32,87,201,0.28)] transition hover:bg-[#194db7] disabled:opacity-70 sm:mt-1 sm:px-6 sm:h-[50px] sm:w-auto"
        >
          <Save className="h-5 w-5" />
          {saving ? "Enregistrement..." : "Enregistrer les modifications"}
        </button>
      </div>
    </div>
  );
}
