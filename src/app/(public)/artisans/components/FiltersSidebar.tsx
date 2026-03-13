"use client";

import React, { useState } from "react";

export default function FiltersSidebar() {
  const [specialites, setSpecialites] = useState<string[]>(["Électricité"]);
  const [note, setNote] = useState<string>("4");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [ville, setVille] = useState("Tunis");

  const toggleSpecialite = (s: string) => {
    setSpecialites((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );
  };

  return (
    <aside className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6 w-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          {/* Filter icon */}
          <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4h18M7 12h10M11 20h2" />
          </svg>
          <span className="font-bold text-gray-900 text-base">Filtres</span>
        </div>
        <button className="text-blue-600 text-sm font-medium hover:underline">
          Tout effacer
        </button>
      </div>

      {/* Spécialité */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Spécialité</h3>
        <div className="flex flex-col gap-2.5">
          {["Plomberie", "Électricité", "Peinture", "Menuiserie"].map((s) => (
            <label key={s} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={specialites.includes(s)}
                onChange={() => toggleSpecialite(s)}
                className="w-4 h-4 accent-blue-600 rounded"
              />
              <span className="text-sm text-gray-700">{s}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-gray-100 mb-5" />

      {/* Note minimale */}
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Note minimale</h3>
        <div className="flex flex-col gap-2.5">
          {[
            { value: "4", stars: 4 },
            { value: "3", stars: 3 },
          ].map(({ value, stars }) => (
            <label key={value} className="flex items-center gap-2.5 cursor-pointer">
              <input
                type="radio"
                name="note"
                value={value}
                checked={note === value}
                onChange={() => setNote(value)}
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
            onChange={(e) => setMin(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
          />
          <span className="text-gray-400 text-sm">-</span>
          <input
            type="number"
            placeholder="Max"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100"
          />
        </div>
      </div>

      <div className="border-t border-gray-100 mb-5" />

      {/* Localisation */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Localisation</h3>
        <div className="relative">
          <select
            value={ville}
            onChange={(e) => setVille(e.target.value)}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-700 appearance-none outline-none focus:border-blue-400 bg-white pr-8"
          >
            <option>Tunis</option>
            <option>Ariana</option>
            <option>La Marsa</option>
            <option>Sousse</option>
            <option>Sfax</option>
            <option>Carthage</option>
            <option>Ben Arous</option>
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