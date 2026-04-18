import React from "react";
import { Search, Building2 } from "lucide-react";
import Image from "next/image";

export default function StatistiqueTopPageHeader() {
  return (
    <div className="flex flex-col md:flex-row items-start md:items-center justify-between bg-white px-6 py-4 border-b border-gray-100">
      <div className="flex items-center gap-6">
        <h1 className="text-xl font-extrabold text-gray-900 tracking-tight">Statistiques & Revenus</h1>
        <nav className="hidden md:flex gap-4">
          <button className="text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors">Aide</button>
          <button className="text-sm font-semibold text-gray-500 hover:text-gray-900 transition-colors">Support</button>
        </nav>
      </div>

      <div className="mt-4 md:mt-0 flex w-full md:w-auto items-center justify-between md:justify-end gap-4 md:gap-6">
        <div className="relative w-full max-w-[240px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher une transaction..."
            className="w-full rounded-lg bg-gray-50 py-2 pl-9 pr-4 text-sm font-medium text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all border border-gray-200"
          />
        </div>
        <div className="flex items-center gap-4">
          <button className="text-gray-500 hover:text-gray-900 transition-colors">
            <Building2 className="h-5 w-5" />
          </button>
          <div className="h-8 w-8 overflow-hidden rounded-full border border-gray-200">
            <Image
              src="/accueil/technicien.avif"
              width={32}
              height={32}
              className="h-full w-full object-cover"
              alt="User Avatar"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
