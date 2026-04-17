"use client";

import { Save } from "lucide-react";

type ServicesNavbarProps = {
  saving: boolean;
  onSave: () => void;
};

export default function ServicesNavbar({ saving, onSave }: ServicesNavbarProps) {
  return (
    <div className="mb-6 flex items-start justify-between gap-4">
      <div>
        <h1 className="text-[42px] font-bold leading-none tracking-[-0.02em] text-[#101828]">Gestion des Services</h1>
        <p className="mt-1 text-[16px] font-medium text-[#48629f]">Configurez vos competences, tarifs et zones de mobilite.</p>
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={onSave}
        className="mt-1 inline-flex h-[50px] shrink-0 items-center gap-2 rounded-[12px] bg-[#2057c9] px-6 text-[15px] font-semibold text-white shadow-[0_8px_20px_rgba(32,87,201,0.28)] transition hover:bg-[#194db7] disabled:opacity-70"
      >
        <Save className="h-5 w-5" />
        {saving ? "Enregistrement..." : "Enregistrer les modifications"}
      </button>
    </div>
  );
}
