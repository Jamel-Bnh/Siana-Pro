"use client";

import {
  ArrowDownToLine,
  BadgeDollarSign,
  ChevronLeft,
  ChevronRight,
  Download,
  Filter,
  History,
  Printer,
  Search,
  Sparkles,
  WalletCards,
  Wrench,
  Zap,
} from "lucide-react";

import { usePaiement, type FactureRow } from "../../hooks/usePaiement";

function formatAmount(amount: number) {
  return Math.round(amount).toLocaleString("en-US");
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
      className: "bg-[#dcfce7] text-[#15803d]",
    };
  }

  if (status === "pending") {
    return {
      label: "EN ATTENTE",
      className: "bg-[#ffedd5] text-[#c2410c]",
    };
  }

  return {
    label: "ECHOUE",
    className: "bg-[#f3f4f6] text-[#4b5563]",
  };
}

function serviceIcon(index: number) {
  const variants = [
    {
      wrapper: "bg-[#e7efff] text-[#1d5fd4]",
      icon: Wrench,
    },
    {
      wrapper: "bg-[#fff3e8] text-[#f97316]",
      icon: Zap,
    },
    {
      wrapper: "bg-[#efeaff] text-[#7d58d8]",
      icon: Sparkles,
    },
  ];

  return variants[index % variants.length];
}

function referenceLabel(reference: string) {
  return reference.startsWith("#") ? reference : `#${reference}`;
}

export default function FacturesHistoryPageContent() {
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
    <section className="mx-auto min-h-[72vh] w-full max-w-7xl px-2 py-3 sm:px-4 lg:px-6">
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-[40px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#1f3f8d] md:text-[50px]">
            Historique des Factures
          </h1>
          <p className="mt-2 text-[15px] text-[#4b679b]">
            Gerez et telechargez vos justificatifs de paiement pour vos services
            Siana Pro.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#d4dbe8] bg-white px-4 text-sm font-semibold text-[#1f2937] hover:bg-[#f8faff]"
          >
            <Download className="h-4 w-4" />
            Exporter (.csv)
          </button>
          <button
            type="button"
            onClick={printStatement}
            className="inline-flex h-11 items-center gap-2 rounded-xl bg-[#23418f] px-4 text-sm font-semibold text-white hover:bg-[#1d3678]"
          >
            <Printer className="h-4 w-4" />
            Imprimer le releve
          </button>
        </div>
      </div>

      {error ? (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      ) : null}

      <section className="rounded-2xl border border-[#d7dfec] bg-white p-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_auto] items-end">
          <label className="space-y-2 w-full">
            <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#6b7f9f]">
              Recherche
            </span>
            <span className="inline-flex h-11 w-full min-w-0 items-center gap-2 rounded-xl border border-[#d7dfec] bg-[#f7f9fc] px-3">
              <Search className="h-4 w-4 text-[#8aa0c2]" />
              <input
                value={draftFilters.q}
                onChange={(event) => updateSearch(event.target.value)}
                placeholder="Service ou Artisan..."
                className="w-full min-w-0 bg-transparent text-sm text-[#334155] outline-none placeholder:text-[#8ea0bd]"
              />
            </span>
          </label>

          <label className="space-y-2 w-full">
            <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#6b7f9f]">
              Du
            </span>
            <input
              type="date"
              value={draftFilters.dateFrom}
              onChange={(event) => updateDateFrom(event.target.value)}
              className="h-11 w-full rounded-xl border border-[#d7dfec] bg-[#f7f9fc] px-3 text-sm text-[#334155]"
            />
          </label>

          <label className="space-y-2 w-full">
            <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#6b7f9f]">
              Au
            </span>
            <input
              type="date"
              value={draftFilters.dateTo}
              onChange={(event) => updateDateTo(event.target.value)}
              className="h-11 w-full rounded-xl border border-[#d7dfec] bg-[#f7f9fc] px-3 text-sm text-[#334155]"
            />
          </label>

          <button
            type="button"
            onClick={applyFilters}
            className="inline-flex h-11 items-center justify-center gap-2 self-end rounded-xl bg-[#f57a30] px-5 text-sm font-semibold text-white hover:bg-[#e56f28] w-full sm:w-auto"
          >
            <Filter className="h-4 w-4" />
            Appliquer les filtres
          </button>
        </div>
      </section>

      <section className="mt-5 overflow-hidden rounded-2xl border border-[#d7dfec] bg-white shadow-[0_8px_24px_rgba(15,23,42,0.05)]">
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse">
            <thead>
              <tr className="bg-[#f6f8fc] text-left text-xs font-bold uppercase tracking-[0.08em] text-[#60759a]">
                <th className="px-5 py-4">Reference</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Service</th>
                <th className="px-5 py-4">Artisan</th>
                <th className="px-5 py-4 text-right">Montant (TND)</th>
                <th className="px-5 py-4">Statut</th>
                <th className="px-5 py-4">Facture</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <tr
                      key={`skeleton-${index}`}
                      className="border-t border-[#e6ecf5]"
                    >
                      <td className="px-5 py-5" colSpan={7}>
                        <div className="h-8 rounded-xl bg-[#edf2fb] skeleton-alive" />
                      </td>
                    </tr>
                  ))
                : rows.map((row, index) => {
                    const status = statusMeta(row.paymentStatus);
                    const service = serviceIcon(index);
                    const ServiceIcon = service.icon;

                    return (
                      <tr
                        key={row.orderId}
                        className="border-t border-[#e6ecf5] text-sm text-[#334155]"
                      >
                        <td className="px-5 py-4 font-semibold text-[#1f4fbf]">
                          {referenceLabel(row.reference)}
                        </td>
                        <td className="px-5 py-4 text-[#4d669f]">
                          {row.dateLabel}
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex h-7 w-7 items-center justify-center rounded-md ${service.wrapper}`}
                            >
                              <ServiceIcon className="h-4 w-4" />
                            </span>
                            <span className="font-medium text-[#1f2937]">
                              {row.serviceLabel}
                            </span>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-[#4d669f]">
                          {row.artisanName}
                        </td>
                        <td className="px-5 py-4 text-right font-semibold text-[#1f2937]">
                          {formatAmount(row.amount)}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-1 text-[11px] font-bold ${status.className}`}
                          >
                            {status.label}
                          </span>
                        </td>
                        <td className="px-5 py-4">
                          <button
                            type="button"
                            onClick={exportCsv}
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#4d669f] hover:bg-[#eef3ff]"
                            aria-label="Telecharger la facture"
                          >
                            <ArrowDownToLine className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}

              {!loading && rows.length === 0 ? (
                <tr>
                  <td
                    className="px-5 py-12 text-center text-sm text-[#667085]"
                    colSpan={7}
                  >
                    Aucune facture trouvee pour les filtres actuels.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#e6ecf5] px-5 py-3 text-sm text-[#667085] sm:flex-row sm:items-center sm:justify-between">
          <p>
            Affichage de {visibleStart} a {visibleEnd} sur {total} factures
          </p>

          {totalPages > 1 ? (
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => changePage(page - 1)}
                disabled={page <= 1}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d0d8e7] text-[#556b91] hover:bg-[#f8faff] disabled:opacity-50"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              {pagination.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => changePage(item)}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold ${
                    item === page
                      ? "border-[#1f4fbf] bg-[#1f4fbf] text-white"
                      : "border-[#d0d8e7] text-[#556b91] hover:bg-[#f8faff]"
                  }`}
                >
                  {item}
                </button>
              ))}

              <button
                type="button"
                onClick={() => changePage(page + 1)}
                disabled={page >= totalPages}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d0d8e7] text-[#556b91] hover:bg-[#f8faff] disabled:opacity-50"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          ) : null}
        </div>
      </section>

      <section className="mt-5 grid gap-4 lg:grid-cols-3">
        <article className="rounded-2xl bg-[linear-gradient(130deg,#21489f_0%,#1f3f8d_100%)] p-5 text-white shadow-[0_10px_25px_rgba(31,63,141,0.28)]">
          <div className="flex items-center gap-2">
            <History className="h-4 w-4 text-white/85" />
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-white/85">
              Total paye ({summaryYear})
            </p>
          </div>
          <p className="mt-2 text-[43px] font-extrabold leading-none">
            {formatAmount(summary?.total_paid_amount ?? 0)}
            <span className="ml-2 text-[32px] font-semibold">TND</span>
          </p>
        </article>

        <article className="rounded-2xl border border-[#d7dfec] bg-white p-5 shadow-[0_8px_20px_rgba(15,23,42,0.05)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#fff0df] text-[#ea6f1f]">
              <WalletCards className="h-5 w-5" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#60759a]">
              Nombre de factures
            </p>
          </div>
          <p className="mt-2 text-[31px] font-bold text-[#1f4fbf]">
            {summary?.invoice_count ?? 0} factures
          </p>
        </article>

        <article className="rounded-2xl border border-[#d7dfec] bg-white p-5 shadow-[0_8px_20px_rgba(15,23,42,0.05)]">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e7f7ec] text-[#16a34a]">
              <BadgeDollarSign className="h-5 w-5" />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.08em] text-[#60759a]">
              Economie Siana Club
            </p>
          </div>
          <p className="mt-2 text-[31px] font-bold text-[#1f4fbf]">
            {formatAmount(summary?.siana_club_savings ?? 0)} TND
          </p>
        </article>
      </section>
    </section>
  );
}
