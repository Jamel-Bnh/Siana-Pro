"use client";

import { Plus, Wrench } from "lucide-react";

import type { PublicCategory } from "@/types/public-services";
import type { ServiceFormState } from "../types";

type ServicesContainerProps = {
  categories: PublicCategory[];
  form: ServiceFormState;
  updateField: <K extends keyof ServiceFormState>(key: K, value: ServiceFormState[K]) => void;
  addZone: () => void;
  removeZone: (zone: string) => void;
};

export default function ServicesContainer({
  categories,
  form,
  updateField,
  addZone,
  removeZone,
}: ServicesContainerProps) {
  return (
    <div className="space-y-5">
      <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
        <h2 className="inline-flex items-center gap-2 text-lg font-semibold text-[#101828]">
          <Wrench className="h-4 w-4 text-[#1d4ed8]" />
          Mes competences
        </h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-[#475467]">Categorie</span>
            <select
              value={form.categoryId}
              onChange={(event) => updateField("categoryId", event.target.value)}
              className="h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#1d4ed8]"
            >
              <option value="">Choisir</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-[#475467]">Tarif de base (TND)</span>
            <input
              type="number"
              min={1}
              value={form.basePrice}
              onChange={(event) => updateField("basePrice", event.target.value)}
              className="h-11 w-full rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#1d4ed8]"
            />
          </label>

          <label className="space-y-1 md:col-span-2">
            <span className="text-xs font-semibold text-[#475467]">Description</span>
            <textarea
              rows={3}
              value={form.description}
              onChange={(event) => updateField("description", event.target.value)}
              placeholder="Expliquez ce que vous faites en quelques mots."
              className="w-full rounded-xl border border-[#d0d5dd] px-3 py-2 text-sm outline-none focus:border-[#1d4ed8]"
            />
          </label>

          <label className="inline-flex items-center gap-2 md:col-span-2">
            <input
              type="checkbox"
              checked={form.isActive}
              onChange={(event) => updateField("isActive", event.target.checked)}
              className="h-4 w-4 rounded border-[#c7d2e4]"
            />
            <span className="text-sm font-medium text-[#344054]">Service actif</span>
          </label>
        </div>
      </article>

      <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
        <h2 className="text-lg font-semibold text-[#101828]">Zone d&apos;intervention</h2>

        <div className="mt-4 flex flex-wrap gap-2">
          {form.zones.map((zone) => (
            <button
              key={zone}
              type="button"
              onClick={() => removeZone(zone)}
              className="rounded-full bg-[#e8efff] px-3 py-1.5 text-xs font-semibold text-[#1d4ed8]"
            >
              {zone} x
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <input
            type="text"
            value={form.newZone}
            onChange={(event) => updateField("newZone", event.target.value)}
            placeholder="Ex: Tunis"
            className="h-10 flex-1 rounded-xl border border-[#d0d5dd] px-3 text-sm outline-none focus:border-[#1d4ed8]"
          />
          <button
            type="button"
            onClick={addZone}
            className="inline-flex h-10 items-center gap-1 rounded-xl bg-[#eef4ff] px-3 text-sm font-semibold text-[#1d4ed8] hover:bg-[#dfe9ff]"
          >
            <Plus className="h-4 w-4" /> Ajouter
          </button>
        </div>
      </article>
    </div>
  );
}
