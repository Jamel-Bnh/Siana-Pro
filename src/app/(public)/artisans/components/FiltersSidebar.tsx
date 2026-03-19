"use client";

import React from "react";
import type { PublicCategory } from "@/types/public-services";

interface FiltersSidebarProps {
  categories: PublicCategory[];
  loading: boolean;
  // Filter state — owned by parent page.tsx
  selectedCategories: number[];
  onToggleCategory: (id: number) => void;
  minNote: string;
  onMinNoteChange: (val: string) => void;
  min: string;
  onMinChange: (val: string) => void;
  max: string;
  onMaxChange: (val: string) => void;
  ville: string;
  onVilleChange: (val: string) => void;
  onClearAll: () => void;
}

const cities = ["Tunis", "Ariana", "La Marsa", "Sousse", "Sfax", "Carthage", "Ben Arous"];

export default function FiltersSidebar({
  categories,
  loading,
  selectedCategories,
  onToggleCategory,
  minNote,
  onMinNoteChange,
  min,
  onMinChange,
  max,
  onMaxChange,
  ville,
  onVilleChange,
  onClearAll,
}: FiltersSidebarProps) {
  const [showAllCategories, setShowAllCategories] = React.useState(false);
  const visibleCategories = showAllCategories ? categories : categories.slice(0, 3);

  return (
    <aside className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18M7 12h10M11 20h2" />
          </svg>
          <span className="font-bold text-gray-900 text-base">Filtres</span>
        </div>
        <button onClick={onClearAll} className="text-blue-600 text-sm font-medium hover:underline">
          Tout effacer
        </button>
      </div>

      {/* Spécialité — dynamic from API */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Spécialité</h3>
        <div className="flex flex-col gap-2.5">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-5 w-32 bg-gray-100 rounded animate-pulse" />
            ))
          ) : (
            visibleCategories.map((cat) => (
              <label key={cat.id} className="flex items-center gap-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(cat.id)}
                  onChange={() => onToggleCategory(cat.id)}
                  className="w-4 h-4 accent-blue-600 rounded"
                />
                <span className="text-sm text-gray-700">{cat.name}</span>
              </label>
            ))
          )}
        </div>
        {!loading && categories.length > 3 && (
          <button
            type="button"
            onClick={() => setShowAllCategories((prev) => !prev)}
            className="mt-3 text-sm font-medium text-blue-600 hover:underline"
          >
            {showAllCategories ? "Voir moins" : "Voir tout"}
          </button>
        )}
      </div>

      <div className="border-t border-gray-100 mb-5" />

      {/* Note minimale */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Note minimale</h3>
        <div className="flex flex-col gap-2.5">
          {[{ value: "4", stars: 4 }, { value: "3", stars: 3 }].map(({ value, stars }) => (
            <label key={value} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="note"
                value={value}
                checked={minNote === value}
                onChange={() => onMinNoteChange(value)}
                className="w-4 h-4 accent-blue-600"
              />
              <span className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill={i < stars ? "#f59e0b" : "#e5e7eb"}>
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
                <span className="text-sm text-gray-600 ml-1">& plus</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 mb-5" />

      {/* Prix */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Prix (TND)</h3>
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Min"
            value={min}
            onChange={(e) => onMinChange(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-[#F3F4F6] placeholder:text-gray-400 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
          />
          <span className="text-gray-400 text-sm">-</span>
          <input
            type="number"
            placeholder="Max"
            value={max}
            onChange={(e) => onMaxChange(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 bg-[#F3F4F6] placeholder:text-gray-400 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="border-t border-gray-100 mb-5" />

      {/* Localisation — static, no backend equivalent */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Localisation</h3>
        <div className="relative">
          <select
            value={ville}
            onChange={(e) => onVilleChange(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 appearance-none outline-none focus:border-blue-400 bg-[#F3F4F6] pr-8"
          >
            {cities.map((city) => (
              <option key={city}>{city}</option>
            ))}
          </select>
          <svg className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {/* CTA */}
      <button className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-xl transition-colors text-sm">
        Appliquer les filtres
      </button>
    </aside>
  );
}
