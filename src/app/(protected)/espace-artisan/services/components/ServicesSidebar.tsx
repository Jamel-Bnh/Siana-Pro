"use client";

import { MapPin } from "lucide-react";

import type { ServiceFormState } from "../types";

type ServicesSidebarProps = {
  form: ServiceFormState;
  hourlyAmount: number;
  updateField: <K extends keyof ServiceFormState>(key: K, value: ServiceFormState[K]) => void;
};

export default function ServicesSidebar({ form, hourlyAmount, updateField }: ServicesSidebarProps) {
  return (
    <aside className="space-y-5">
      <article className="rounded-2xl bg-[#1d4ed8] p-5 text-white">
        <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/80">Tarif horaire</p>
        <p className="mt-2 text-4xl font-bold">
          {Math.round(hourlyAmount || 0)} <span className="text-xl">TND/h</span>
        </p>
        <p className="mt-2 text-xs text-white/85">Mettez votre prix principal pour attirer plus de demandes.</p>
      </article>

      <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
        <h2 className="text-sm font-semibold text-[#101828]">Tarification detaillee</h2>

        <div className="mt-4 space-y-3">
          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#475467]">Par heure (TND)</span>
            <input
              type="number"
              min={0}
              value={form.hourlyRate}
              onChange={(event) => updateField("hourlyRate", event.target.value)}
              className="h-10 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#1d4ed8]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-xs font-semibold text-[#475467]">Par m2 (TND)</span>
            <input
              type="number"
              min={0}
              value={form.m2Rate}
              onChange={(event) => updateField("m2Rate", event.target.value)}
              className="h-10 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#1d4ed8]"
            />
          </label>

          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.quoteEnabled}
              onChange={(event) => updateField("quoteEnabled", event.target.checked)}
              className="h-4 w-4"
            />
            <span className="text-sm text-[#344054]">Activer devis personnalise</span>
          </label>

          {form.quoteEnabled ? (
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-[#475467]">Texte devis</span>
              <textarea
                rows={3}
                value={form.quoteText}
                onChange={(event) => updateField("quoteText", event.target.value)}
                className="w-full rounded-xl border border-[#d0d5dd] px-3 py-2 text-sm outline-none focus:border-[#1d4ed8]"
              />
            </label>
          ) : null}
        </div>
      </article>

      <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#1d4ed8]">
          <MapPin className="h-4 w-4" /> Conseil
        </p>
        <p className="mt-2 text-sm leading-6 text-[#667085]">
          Ajoutez des zones proches de vous et gardez un tarif simple. Les clients comprennent mieux et reservent plus vite.
        </p>
      </article>
    </aside>
  );
}
