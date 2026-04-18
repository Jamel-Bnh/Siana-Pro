"use client";

import { useState } from "react";
import { LifeBuoy } from "lucide-react";

import type { ServiceFormState } from "../types";

type ServicesSidebarProps = {
  form: ServiceFormState;
  hourlyAmount: number;
  updateField: <K extends keyof ServiceFormState>(key: K, value: ServiceFormState[K]) => void;
};

type ToggleProps = {
  checked: boolean;
  onChange: () => void;
};

function Toggle({ checked, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      onClick={onChange}
      className={`relative inline-flex h-7 w-12 items-center rounded-full p-1 transition ${checked ? "bg-[#2459ce]" : "bg-[#d6dde8]"}`}
    >
      <span className={`h-5 w-5 rounded-full bg-white transition ${checked ? "translate-x-5" : "translate-x-0"}`} />
    </button>
  );
}

export default function ServicesSidebar({ form, hourlyAmount, updateField }: ServicesSidebarProps) {
  const [urgentEnabled, setUrgentEnabled] = useState(false);
  const [visibleOnMap, setVisibleOnMap] = useState(true);
  const [isEditingRate, setIsEditingRate] = useState(false);
  const [hourlyDraft, setHourlyDraft] = useState("");
  const shownHourlyAmount = 45;

  const handleEditPricing = () => {
    if (!isEditingRate) {
      setHourlyDraft(form.hourlyRate || String(Math.round(hourlyAmount || shownHourlyAmount)));
      setIsEditingRate(true);
      return;
    }

    const parsed = Number.parseFloat(hourlyDraft.trim());
    if (!Number.isFinite(parsed) || parsed <= 0) {
      return;
    }

    const normalized = String(Math.round(parsed));
    updateField("hourlyRate", normalized);

    if (!form.basePrice || Number.parseFloat(form.basePrice) <= 0) {
      updateField("basePrice", normalized);
    }

    setIsEditingRate(false);
    setHourlyDraft("");
  };

  const cancelRateEditing = () => {
    setIsEditingRate(false);
    setHourlyDraft("");
  };

  return (
    <aside className="space-y-5">
      <article className="overflow-hidden rounded-2xl bg-[#2459ce] p-6 text-white shadow-[inset_0_-20px_40px_rgba(17,45,116,0.25)]">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d8e4ff]">Tarif horaire</p>
        <p className="mt-2 text-[58px] font-bold leading-none">
          {Math.round(hourlyAmount || shownHourlyAmount)} <span className="text-[30px] font-semibold">TND/h</span>
        </p>
        <div className="mt-5 space-y-3 text-[14px]">
          <div className="flex items-center justify-between">
            <span className="text-white/85">Frais de deplacement</span>
            <span className="font-semibold">15 TND</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-white/85">Majoration Soir/Week-end</span>
            <span className="font-semibold">+20%</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleEditPricing}
          className="mt-5 inline-flex h-[48px] w-full items-center justify-center rounded-[12px] bg-white/16 text-[14px] font-semibold backdrop-blur hover:bg-white/24"
        >
          {isEditingRate ? "Appliquer le tarif" : "Modifier les tarifs"}
        </button>

        {isEditingRate ? (
          <div className="mt-3 rounded-[10px] bg-white/12 p-2.5">
            <div className="flex items-center gap-2">
              <input
                type="number"
                min={1}
                value={hourlyDraft}
                onChange={(event) => setHourlyDraft(event.target.value)}
                className="h-9 flex-1 rounded-[8px] border border-white/30 bg-white/95 px-3 text-sm font-semibold text-[#1f2430] outline-none"
              />
              <span className="text-xs font-semibold text-white/90">TND/h</span>
            </div>
            <button
              type="button"
              onClick={cancelRateEditing}
              className="mt-2 text-xs font-semibold text-white/85 hover:text-white"
            >
              Annuler
            </button>
          </div>
        ) : null}
      </article>

      <article className="rounded-2xl border border-[#d7deeb] bg-white p-5">
        <h2 className="text-[16px] font-bold uppercase tracking-[0.08em] text-[#7484a1]">Parametres rapides</h2>

        <div className="mt-4 space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[16px] font-semibold text-[#1f2430]">Urgences 24/7</p>
              <p className="text-[12px] text-[#7e8da5]">Accepter les interventions de nuit</p>
            </div>
            <Toggle checked={urgentEnabled} onChange={() => setUrgentEnabled((previous) => !previous)} />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[16px] font-semibold text-[#1f2430]">Devis instantane</p>
              <p className="text-[12px] text-[#7e8da5]">Estimation automatique activee</p>
            </div>
            <Toggle
              checked={form.quoteEnabled}
              onChange={() => updateField("quoteEnabled", !form.quoteEnabled)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-[16px] font-semibold text-[#1f2430]">Visible sur la carte</p>
              <p className="text-[12px] text-[#7e8da5]">Afficher ma position en direct</p>
            </div>
            <Toggle checked={visibleOnMap} onChange={() => setVisibleOnMap((previous) => !previous)} />
          </div>
        </div>
      </article>

      <article className="rounded-2xl bg-[#dce3ef] px-6 py-7 text-center">
        <p className="text-[16px] font-semibold text-[#6f7f9f]">Besoin d&apos;aide pour configurer vos forfaits ?</p>
        <button
          type="button"
          className="mt-3 inline-flex items-center gap-2 text-[16px] font-semibold text-[#2459ce] hover:underline"
        >
          <LifeBuoy className="h-5 w-5" /> Contacter le support Pro
        </button>
      </article>
    </aside>
  );
}
