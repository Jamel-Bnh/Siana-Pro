"use client";

import { ChevronLeft, ChevronRight, Printer, Search, SlidersHorizontal } from "lucide-react";

import type { FactureRow } from "../hooks/usePaiement";

type FacturesTableProps = {
  loading: boolean;
  rows: FactureRow[];
  draftFilters: {
    q: string;
    dateFrom: string;
    dateTo: string;
  };
  page: number;
  total: number;
  totalPages: number;
  visibleStart: number;
  visibleEnd: number;
  onSearchChange: (value: string) => void;
  onDateFromChange: (value: string) => void;
  onDateToChange: (value: string) => void;
  onApplyFilters: () => void;
  onChangePage: (page: number) => void;
  onPrint: () => void;
};

function formatAmount(amount: number) {
  return Math.round(amount).toLocaleString("fr-TN");
}

function pageItems(currentPage: number, totalPages: number) {
  if (totalPages <= 3) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 2) {
    return [1, 2, 3];
  }

  if (currentPage >= totalPages - 1) {
    return [totalPages - 2, totalPages - 1, totalPages];
  }

  return [currentPage - 1, currentPage, currentPage + 1];
}

function statusMeta(status: FactureRow["paymentStatus"]) {
  if (status === "paid") {
    return {
      label: "PAYEE",
      className: "bg-[#e7f8ee] text-[#1c9f57]",
    };
  }

  if (status === "pending") {
    return {
      label: "EN ATTENTE",
      className: "bg-[#fff3e8] text-[#f97316]",
    };
  }

  return {
    label: "ECHOUE",
    className: "bg-[#feeff0] text-[#d92d20]",
  };
}

export default function FacturesTable({
  loading,
  rows,
  draftFilters,
  page,
  total,
  totalPages,
  visibleStart,
  visibleEnd,
  onSearchChange,
  onDateFromChange,
  onDateToChange,
  onApplyFilters,
  onChangePage,
  onPrint,
}: FacturesTableProps) {
  const pagination = pageItems(page, totalPages);

  return (
    <section className="rounded-[28px] border border-[#dce4f2] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col gap-4 border-b border-[#edf1f7] pb-5 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#101828]">Historique des factures</h2>
          <p className="mt-1 text-sm text-[#667085]">
            Retrouvez vos references, montants et statuts de paiement en un seul endroit.
          </p>
        </div>

        <button
          type="button"
          onClick={onPrint}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#d0d5dd] px-5 text-sm font-semibold text-[#344054] hover:bg-[#f8fafc]"
        >
          <Printer className="h-4 w-4" />
          Imprimer le releve
        </button>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[1.5fr_1fr_1fr_auto]">
        <label className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#7a859c]">
            Recherche
          </span>
          <span className="inline-flex h-12 items-center gap-3 rounded-2xl border border-[#dce2ef] bg-[#f6f8fc] px-4">
            <Search className="h-4 w-4 text-[#a6b1c8]" />
            <input
              value={draftFilters.q}
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Service ou artisan..."
              className="w-full bg-transparent text-sm text-[#64708a] outline-none placeholder:text-[#9ca8c0]"
            />
          </span>
        </label>

        <label className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#7a859c]">
            Du
          </span>
          <input
            type="date"
            value={draftFilters.dateFrom}
            onChange={(event) => onDateFromChange(event.target.value)}
            className="h-12 rounded-2xl border border-[#dce2ef] bg-[#f6f8fc] px-4 text-sm text-[#64708a]"
          />
        </label>

        <label className="space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#7a859c]">
            Au
          </span>
          <input
            type="date"
            value={draftFilters.dateTo}
            onChange={(event) => onDateToChange(event.target.value)}
            className="h-12 rounded-2xl border border-[#dce2ef] bg-[#f6f8fc] px-4 text-sm text-[#64708a]"
          />
        </label>

        <button
          type="button"
          onClick={onApplyFilters}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#f97316] px-6 text-sm font-semibold text-white hover:bg-[#ea670f]"
        >
          <SlidersHorizontal className="h-4 w-4" />
          Filtrer
        </button>
      </div>

      <div className="mt-5 overflow-hidden rounded-3xl border border-[#e4e7ec]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#f8fafc] text-left text-xs font-bold uppercase tracking-[0.08em] text-[#7a859c]">
                <th className="px-5 py-4">Reference</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Artisan</th>
                <th className="px-5 py-4">Montant</th>
                <th className="px-5 py-4">Statut</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <tr key={`skeleton-${index}`} className="border-t border-[#e4e7ec]">
                      <td className="px-5 py-5" colSpan={6}>
                        <div className="h-8 rounded-2xl bg-[#ecf2ff]" />
                      </td>
                    </tr>
                  ))
                : rows.map((row) => {
                    const status = statusMeta(row.paymentStatus);

                    return (
                      <tr key={row.orderId} className="border-t border-[#e4e7ec] text-sm text-[#475467]">
                        <td className="px-5 py-5 font-semibold text-[#1d4ed8]">#{row.reference}</td>
                        <td className="px-5 py-5">{row.dateLabel}</td>
                        <td className="px-5 py-5 font-semibold text-[#101828]">{row.serviceLabel}</td>
                        <td className="px-5 py-5">{row.artisanName}</td>
                        <td className="px-5 py-5 font-semibold text-[#101828]">
                          {formatAmount(row.amount)} TND
                        </td>
                        <td className="px-5 py-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1.5 text-[11px] font-bold ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}

              {!loading && rows.length === 0 ? (
                <tr>
                  <td className="px-5 py-12 text-center text-sm text-[#667085]" colSpan={6}>
                    Aucune facture trouvee pour les filtres actuels.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-4 flex flex-col gap-3 text-sm text-[#667085] sm:flex-row sm:items-center sm:justify-between">
        <p>
          Affichage de {visibleStart} a {visibleEnd} sur {total} factures
        </p>

        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => onChangePage(page - 1)}
            disabled={page <= 1}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {pagination.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onChangePage(item)}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-xl border text-sm font-semibold ${
                item === page
                  ? "border-[#1d4ed8] bg-[#1d4ed8] text-white"
                  : "border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc]"
              }`}
            >
              {item}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onChangePage(page + 1)}
            disabled={page >= totalPages}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
