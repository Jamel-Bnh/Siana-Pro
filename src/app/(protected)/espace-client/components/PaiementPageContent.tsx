"use client";

import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  Search,
} from "lucide-react";

import { usePaiement, type FactureRow } from "../paiement/hooks/usePaiement";

function formatAmount(amount: number) {
  return Math.round(amount).toLocaleString("fr-TN");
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

export default function PaiementPageContent() {
  const {
    loading,
    error,
    draftFilters,
    page,
    total,
    totalPages,
    rows,
    summary,
    summaryYear,
    visibleStart,
    visibleEnd,
    applyFilters,
    updateSearch,
    updateDateFrom,
    updateDateTo,
    changePage,
    exportCsv,
    printStatement,
  } = usePaiement();

  const pagination = pageItems(page, totalPages);

  return (
    <section className="min-h-[72vh] overflow-hidden rounded-2xl bg-[#eef3fb] px-5 py-6 lg:px-7">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-[42px] font-extrabold leading-tight text-[#1f3d7a]">
            Historique des Factures
          </h1>
          <p className="mt-1 text-[15px] text-[#5f739b]">
            Gerez et telechargez vos justificatifs de paiement pour vos services Siana Pro.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#d4ddeb] bg-white px-4 text-[13px] font-semibold text-[#344b74] transition-colors hover:bg-[#f7faff]"
          >
            <Download className="h-3.5 w-3.5" />
            Exporter (.csv)
          </button>
          <button
            type="button"
            onClick={printStatement}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#234296] px-4 text-[13px] font-semibold text-white transition-colors hover:bg-[#1d387f]"
          >
            <Printer className="h-3.5 w-3.5" />
            Imprimer le releve
          </button>
        </div>
      </div>

      <article className="rounded-xl border border-[#d9e4f5] bg-white px-4 py-4">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7b8fb7]">
          Recherche
        </p>

        <div className="mt-2 grid grid-cols-1 gap-3 lg:grid-cols-[1.6fr_1fr_1fr_auto]">
          <label className="inline-flex h-11 items-center gap-2 rounded-lg border border-[#d8e2f2] bg-[#f9fbff] px-3">
            <Search className="h-4 w-4 text-[#9bb0d3]" />
            <input
              value={draftFilters.q}
              onChange={(event) => updateSearch(event.target.value)}
              placeholder="Service ou Artisan..."
              className="w-full bg-transparent text-sm text-[#415779] placeholder:text-[#99acce]"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7b8fb7]">
              Du
            </span>
            <input
              type="date"
              value={draftFilters.dateFrom}
              onChange={(event) => updateDateFrom(event.target.value)}
              className="h-11 w-full rounded-lg border border-[#d8e2f2] bg-[#f9fbff] px-3 text-sm text-[#415779]"
            />
          </label>

          <label className="space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#7b8fb7]">
              Au
            </span>
            <input
              type="date"
              value={draftFilters.dateTo}
              onChange={(event) => updateDateTo(event.target.value)}
              className="h-11 w-full rounded-lg border border-[#d8e2f2] bg-[#f9fbff] px-3 text-sm text-[#415779]"
            />
          </label>

          <button
            type="button"
            onClick={applyFilters}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#f97316] px-5 text-[13px] font-semibold text-white transition-colors hover:bg-[#ea670f]"
          >
            Appliquer les filtres
          </button>
        </div>
      </article>

      <article className="mt-5 overflow-hidden rounded-xl border border-[#d9e4f5] bg-white">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="border-b border-[#e4ecf8] bg-[#f7faff] text-left text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8196be]">
                <th className="px-4 py-3">Reference</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Service</th>
                <th className="px-4 py-3">Artisan</th>
                <th className="px-4 py-3">Montant (TND)</th>
                <th className="px-4 py-3">Statut</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <tr key={`skeleton-${index}`} className="border-b border-[#eef3fb]">
                      <td className="px-4 py-4" colSpan={6}>
                        <div className="h-6 animate-pulse rounded-lg bg-[#ecf2ff]" />
                      </td>
                    </tr>
                  ))
                : rows.map((row) => {
                    const status = statusMeta(row.paymentStatus);

                    return (
                      <tr key={row.orderId} className="border-b border-[#eef3fb] text-[13px] text-[#465c80]">
                        <td className="px-4 py-4 font-semibold text-[#214ea0]">#{row.reference}</td>
                        <td className="px-4 py-4">{row.dateLabel}</td>
                        <td className="px-4 py-4">
                          <div className="inline-flex items-center gap-2">
                            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#eef3ff]">
                              <Image
                                src={row.serviceIconPath}
                                alt={row.serviceLabel}
                                width={16}
                                height={16}
                              />
                            </span>
                            <span>{row.serviceLabel}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4">
                          <div className="inline-flex items-center gap-2">
                            {row.artisanAvatar ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={row.artisanAvatar}
                                alt={row.artisanName}
                                className="h-6 w-6 rounded-full object-cover"
                              />
                            ) : (
                              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#dee8fa] text-[10px] font-bold text-[#3b5f9e]">
                                {row.artisanName.slice(0, 1).toUpperCase()}
                              </span>
                            )}
                            <span className="max-w-40 truncate">{row.artisanName}</span>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-[15px] font-bold text-[#1f2a44]">
                          {formatAmount(row.amount)}
                        </td>
                        <td className="px-4 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}

              {!loading && rows.length === 0 ? (
                <tr>
                  <td className="px-4 py-10 text-center text-sm text-[#6b82aa]" colSpan={6}>
                    Aucune facture trouvee pour les filtres actuels.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#e4ecf8] px-4 py-3 text-[12px] text-[#7b8fb7] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Affichage de {visibleStart} a {visibleEnd} sur {total} factures
          </p>

          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => changePage(page - 1)}
              disabled={page <= 1}
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d8e2f2] bg-white text-[#7b8fb7] disabled:opacity-45"
              aria-label="Page precedente"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>

            {pagination.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => changePage(item)}
                className={`inline-flex h-7 w-7 items-center justify-center rounded border text-[11px] font-semibold transition-colors ${
                  item === page
                    ? "border-[#2d4fa2] bg-[#2d4fa2] text-white"
                    : "border-[#d8e2f2] bg-white text-[#607ba9] hover:bg-[#f2f7ff]"
                }`}
              >
                {item}
              </button>
            ))}

            <button
              type="button"
              onClick={() => changePage(page + 1)}
              disabled={page >= totalPages}
              className="inline-flex h-7 w-7 items-center justify-center rounded border border-[#d8e2f2] bg-white text-[#7b8fb7] disabled:opacity-45"
              aria-label="Page suivante"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </article>

      {error ? (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {error}
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-1 gap-3 xl:grid-cols-3">
        <article className="rounded-xl bg-[#2d4fa2] p-5 text-white shadow-[0_8px_20px_rgba(35,66,150,0.28)]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#d7e4ff]">
            Total paye ({summaryYear})
          </p>
          <p className="mt-2 text-[40px] font-extrabold leading-none">
            {formatAmount(summary?.total_paid_amount ?? 0)}
            <span className="ml-2 text-lg font-semibold">TND</span>
          </p>
        </article>

        <article className="rounded-xl border border-[#d9e4f5] bg-white p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8196be]">
            Nombre de factures
          </p>
          <p className="mt-2 text-[34px] font-bold leading-none text-[#24468f]">
            {summary?.invoice_count ?? 0}
            <span className="ml-2 text-lg font-medium text-[#5f739b]">services</span>
          </p>
        </article>

        <article className="rounded-xl border border-[#d9e4f5] bg-white p-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8196be]">
            Economie Siana Club
          </p>
          <p className="mt-2 text-[34px] font-bold leading-none text-[#16a34a]">
            {formatAmount(summary?.siana_club_savings ?? 0)}
            <span className="ml-2 text-lg font-medium text-[#5f739b]">TND</span>
          </p>
        </article>
      </div>
    </section>
  );
}
