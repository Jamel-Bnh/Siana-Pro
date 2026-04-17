"use client";

import { Save } from "lucide-react";

type ServicesNavbarProps = {
  saving: boolean;
  onSave: () => void;
};

export default function ServicesNavbar({ saving, onSave }: ServicesNavbarProps) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 className="text-[34px] font-bold tracking-tight text-[#101828]">Gestion des services</h1>
        <p className="mt-1 text-sm text-[#667085]">Configurez votre metier, vos prix et vos zones.</p>
      </div>

      <button
        type="button"
        disabled={saving}
        onClick={onSave}
        className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#1d4ed8] px-4 text-sm font-semibold text-white hover:bg-[#1a44bd] disabled:opacity-70"
      >
        <Save className="h-4 w-4" />
        {saving ? "Enregistrement..." : "Enregistrer"}
      </button>
    </div>
  );
}
