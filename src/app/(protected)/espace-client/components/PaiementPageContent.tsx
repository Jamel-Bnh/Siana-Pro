"use client";

import Image from "next/image";
import {
  BadgeDollarSign,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Download,
  ReceiptText,
  Printer,
  Search,
  SlidersHorizontal,
} from "lucide-react";

import { usePaiement, type FactureRow } from "../paiement/hooks/usePaiement";

function formatAmount(amount: number) {
  return Math.round(amount).toLocaleString("en-US");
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
    <section className="mx-auto min-h-[72vh] w-full max-w-240 px-0 py-2">
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#163a85] md:text-[50px]">
            Historique des Factures
          </h1>
          <p className="mt-1.5 text-[14px] font-medium leading-tight text-[#5f739b]">
            Gerez et telechargez vos justificatifs de paiement pour vos services Siana Pro.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-13 items-center gap-2.5 rounded-xl border border-[#d7dce8] bg-white px-6 text-[14px] font-semibold text-[#454b5a] transition-colors hover:bg-[#f7faff]"
          >
            <Download className="h-4 w-4" />
            Exporter (.csv)
          </button>
          <button
            type="button"
            onClick={printStatement}
            className="inline-flex h-13 items-center gap-2.5 rounded-xl bg-[#163a92] px-7 text-[14px] font-semibold text-white transition-colors hover:bg-[#132f75]"
          >
            <Printer className="h-4 w-4" />
            Imprimer le releve
          </button>
        </div>
      </div>

      <article className="rounded-2xl border border-[#d6dceb] bg-white px-5 py-4 shadow-[0_2px_8px_rgba(16,24,40,0.04)]">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.6fr_1fr_1fr_auto] lg:items-end">
          <label className="space-y-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#7a859c]">
              Recherche
            </span>
            <span className="inline-flex h-13 items-center gap-3 rounded-xl border border-[#dce2ef] bg-[#f6f8fc] px-4">
              <Search className="h-5 w-5 text-[#a6b1c8]" />
              <input
                value={draftFilters.q}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="Service ou Artisan..."
                className="w-full bg-transparent text-[15px] font-medium text-[#64708a] placeholder:text-[#9ca8c0]"
              />
            </span>
          </label>

          <label className="space-y-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#7a859c]">
              Du
            </span>
            <input
              type="date"
              value={draftFilters.dateFrom}
              onChange={(event) => updateDateFrom(event.target.value)}
              className="h-13 w-full rounded-xl border border-[#dce2ef] bg-[#f6f8fc] px-4 text-[15px] font-medium text-[#64708a]"
            />
          </label>

          <label className="space-y-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.06em] text-[#7a859c]">
              Au
            </span>
            <input
              type="date"
              value={draftFilters.dateTo}
              onChange={(event) => updateDateTo(event.target.value)}
              className="h-13 w-full rounded-xl border border-[#dce2ef] bg-[#f6f8fc] px-4 text-[15px] font-medium text-[#64708a]"
            />
          </label>

          <button
            type="button"
            onClick={applyFilters}
            className="inline-flex h-13 items-center justify-center gap-2 rounded-xl bg-[#f97316] px-8 text-[15px] font-semibold text-white transition-colors hover:bg-[#ea670f]"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Appliquer les filtres
          </button>
        </div>
      </article>

      <article className="mt-5 overflow-hidden rounded-2xl border border-[#d6dceb] bg-white shadow-[0_2px_8px_rgba(16,24,40,0.04)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="border-b border-[#e4e9f5] bg-[#f3f5f9] text-left text-[12px] font-bold uppercase tracking-[0.08em] text-[#7a859c]">
                <th className="px-6 py-5">Reference</th>
                <th className="px-6 py-5">Date</th>
                <th className="px-6 py-5">Service</th>
                <th className="px-6 py-5">Artisan</th>
                <th className="px-6 py-5">Montant (TND)</th>
                <th className="px-6 py-5">Statut</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <tr key={`skeleton-${index}`} className="border-b border-[#e9edf6]">
                      <td className="px-6 py-5" colSpan={6}>
                        <div className="h-7 animate-pulse rounded-lg bg-[#ecf2ff]" />
                      </td>
                    </tr>
                  ))
                : rows.map((row) => {
                    const status = statusMeta(row.paymentStatus);

                    return (
                      <tr key={row.orderId} className="border-b border-[#e9edf6] text-[14px] text-[#5f6980]">
                        <td className="px-6 py-5 font-bold text-[#244c97]">#{row.reference}</td>
                        <td className="px-6 py-5 font-medium">{row.dateLabel}</td>
                        <td className="px-6 py-5">
                          <div className="inline-flex items-center gap-3">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#eaf0ff]">
                              <Image
                                src={row.serviceIconPath}
                                alt={row.serviceLabel}
                                width={18}
                                height={18}
                              />
                            </span>
                            <span className="font-semibold">{row.serviceLabel}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5">
                          <div className="inline-flex items-center gap-3">
                            {row.artisanAvatar ? (
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={row.artisanAvatar}
                                alt={row.artisanName}
                                className="h-8 w-8 rounded-full object-cover"
                              />
                            ) : (
                              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#dee8fa] text-[14px] font-bold text-[#3b5f9e]">
                                {row.artisanName.slice(0, 1).toUpperCase()}
                              </span>
                            )}
                            <span className="max-w-56 truncate font-medium">{row.artisanName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-5 text-[29px] font-black text-[#1f2a44]">
                          {formatAmount(row.amount)}
                        </td>
                        <td className="px-6 py-5">
                          <span
                            className={`inline-flex rounded-full px-4 py-1.5 text-[11px] font-black leading-none ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>
                      </tr>
                    );
                  })}

              {!loading && rows.length === 0 ? (
                <tr>
                  <td className="px-6 py-12 text-center text-[14px] text-[#6b82aa]" colSpan={6}>
                    Aucune facture trouvee pour les filtres actuels.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#e4e9f5] px-6 py-4 text-[13px] font-medium text-[#8b95aa] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Affichage de {visibleStart} a {visibleEnd} sur {total} factures
          </p>

          <div className="inline-flex items-center gap-2">
            <button
              type="button"
              onClick={() => changePage(page - 1)}
              disabled={page <= 1}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#d8deea] bg-white text-[#7b8fb7] disabled:opacity-45"
              aria-label="Page precedente"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            {pagination.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => changePage(item)}
                className={`inline-flex h-11 w-11 items-center justify-center rounded-lg border text-[13px] font-bold transition-colors ${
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
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#d8deea] bg-white text-[#7b8fb7] disabled:opacity-45"
              aria-label="Page suivante"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </article>

      {error ? (
        <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-600">
          {error}
        </div>
      ) : null}

      <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-3">
        <article className="relative overflow-hidden rounded-2xl bg-[#2d4fa2] p-6 text-white shadow-[0_8px_20px_rgba(35,66,150,0.28)]">
          <ReceiptText className="absolute -bottom-4 right-4 h-24 w-24 text-white/10" />
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#d7e4ff]">
            Total paye ({summaryYear})
          </p>
          <p className="mt-2 text-[46px] font-black leading-none">
            {formatAmount(summary?.total_paid_amount ?? 0)}
            <span className="ml-2 text-[32px] font-bold">TND</span>
          </p>
        </article>

        <article className="rounded-2xl border border-[#d6dceb] bg-white p-6">
          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ffedd5] text-[#f97316]">
            <BadgeDollarSign className="h-6 w-6" />
          </div>
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#8196be]">
            Nombre de factures
          </p>
          <p className="mt-1 text-[40px] font-black leading-none text-[#24468f]">
            {summary?.invoice_count ?? 0}
            <span className="ml-2 text-[24px] font-bold text-[#24468f]">services</span>
          </p>
        </article>

        <article className="rounded-2xl border border-[#d6dceb] bg-white p-6">
          <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#dcfce7] text-[#22c55e]">
            <BadgeCheck className="h-6 w-6" />
          </div>
          <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#8196be]">
            Economie Siana Club
          </p>
          <p className="mt-1 text-[40px] font-black leading-none text-[#24468f]">
            {formatAmount(summary?.siana_club_savings ?? 0)}
            <span className="ml-2 text-[24px] font-bold text-[#24468f]">TND</span>
          </p>
        </article>
      </div>
    </section>
  );
}
