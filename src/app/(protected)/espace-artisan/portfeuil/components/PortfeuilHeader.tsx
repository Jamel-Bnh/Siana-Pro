import { Download } from "lucide-react";

export default function PortfeuilHeader() {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h1 className="text-[30px] font-semibold tracking-[-0.03em] text-slate-950 sm:text-[36px]">Mon Portefeuille</h1>
        <p className="mt-2 max-w-2xl text-[15px] leading-6 text-slate-500">
          Gérez vos revenus, commissions et retraits en un seul endroit.
        </p>
      </div>

      <button className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition-colors hover:bg-slate-50">
        <Download size={16} />
        Exporter Relevé
      </button>
    </div>
  );
}
