import React from "react";
import { AlertCircle } from "lucide-react";

export default function LitigesHeader() {
  return (
    <div className="mb-6 flex flex-col justify-between md:flex-row md:items-center">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Centre de Litiges</h1>
        <p className="mt-1 text-sm text-gray-500">Gérez vos différends et suivez vos médiations en cours</p>
      </div>

      <button className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-[#1b5ded] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-blue-600 focus:outline-none md:mt-0 shadow-sm">
        <AlertCircle size={18} />
        Signaler un problème
      </button>
    </div>
  );
}