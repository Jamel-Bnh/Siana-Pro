"use client";

import Link from "next/link";
import {
  ArrowDownToLine,
  ChevronLeft,
  ChevronRight,
  CircleDot,
  History,
  Plug,
  Sparkles,
  Wrench,
} from "lucide-react";

import type { FactureRow } from "../hooks/usePaiement";

type FacturesTableProps = {
  loading: boolean;
  rows: FactureRow[];
  page: number;
  totalPages: number;
  onChangePage: (page: number) => void;
  onExport: () => void;
};

function formatAmount(amount: number) {
  return Math.round(amount)
    .toLocaleString("fr-TN")
    .replace(/[\s\u00A0]/g, ".");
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
      label: "Paye",
      className: "border-[#ccebd6] bg-[#ebf9f0] text-[#1e9a56]",
      amountClassName: "text-[#101828]",
    };
  }

  if (status === "pending") {
    return {
      label: "En attente",
      className: "border-[#ffdcbf] bg-[#fff5ea] text-[#de7a22]",
      amountClassName: "text-[#101828]",
    };
  }

  return {
    label: "Rembourse",
    className: "border-[#d7d9de] bg-[#f2f4f7] text-[#4b5565]",
    amountClassName: "text-[#98a1b2] line-through",
  };
}

function serviceIcon(index: number) {
  const variants = [
    {
      wrapper: "bg-[#edf3ff] text-[#1d5fd4]",
      icon: Wrench,
    },
    {
      wrapper: "bg-[#fff2e7] text-[#f97316]",
      icon: Plug,
    },
    {
      wrapper: "bg-[#f2ecff] text-[#7d58d8]",
      icon: Sparkles,
    },
  ];

  return variants[index % variants.length];
}

export default function FacturesTable({
  loading,
  rows,
  page,
  totalPages,
  onChangePage,
  onExport,
}: FacturesTableProps) {
  const pagination = pageItems(page, totalPages);

  return (
    <section className="overflow-hidden rounded-2xl border border-[#d3dce9] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.05)]">
      <div className="flex flex-col gap-3 border-b border-[#e6ecf5] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-start gap-2 sm:items-center">
          <History className="mt-1 h-5 w-5 shrink-0 text-[#1d5fd4] sm:mt-0" />
          <h2 className="min-w-0 break-words text-[20px] font-semibold leading-tight text-[#111827] sm:text-[24px] lg:text-[31px]">
            Historique des transactions
          </h2>
        </div>

        <Link
          href="/espace-client/paiement/factures"
          className="text-sm font-semibold text-[#1d5fd4]"
        >
          Voir toutes les factures
        </Link>
      </div>

      <div className="overflow-hidden">
        {/* Mobile View */}
        <div className="flex flex-col lg:hidden">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`skeleton-mob-${index}`}
                  className="border-t border-[#e4e7ec] p-4"
                >
                  <div className="h-20 rounded-2xl bg-[#ecf2ff]" />
                </div>
              ))
            : rows.map((row, index) => {
                const status = statusMeta(row.paymentStatus);
                const service = serviceIcon(index);
                const ServiceIcon = service.icon;

                return (
                  <div
                    key={row.orderId}
                    className="flex flex-col gap-3 border-t border-[#e4e7ec] p-4 text-sm"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-3">
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${service.wrapper}`}
                        >
                          <ServiceIcon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="truncate font-semibold text-[#161f32]">
                            {row.serviceLabel}
                          </p>
                          <p className="truncate text-xs text-[#5f739b]">
                            {row.artisanName}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={onExport}
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f6f8fc] text-[#4d669f] hover:bg-[#eef3ff]"
                        aria-label="Telecharger la facture"
                      >
                        <ArrowDownToLine className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between rounded-xl bg-[#f8fafc] px-4 py-3">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${status.className}`}
                        >
                          <CircleDot className="h-2 w-2" />
                          {status.label}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] font-medium text-[#667085]">
                          {row.dateLabel}
                        </p>
                        <p
                          className={`mt-0.5 text-[16px] font-bold ${status.amountClassName}`}
                        >
                          {formatAmount(row.amount)}{" "}
                          <span className="text-[10px] font-semibold text-[#4b5565]">
                            TND
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}

          {!loading && rows.length === 0 ? (
            <div className="px-5 py-12 text-center text-sm text-[#667085]">
              Aucune facture trouvee pour les filtres actuels.
            </div>
          ) : null}
        </div>

        {/* Desktop View */}
        <div className="hidden overflow-x-auto lg:block">
          <table className="min-w-full border-collapse table-fixed">
            <thead>
              <tr className="bg-[#f6f8fc] text-left text-xs font-bold uppercase tracking-[0.04em] text-[#4f6ea7]">
                <th className="w-[40%] px-5 py-4">Service</th>
                <th className="w-[15%] px-5 py-4">Date</th>
                <th className="w-[15%] px-5 py-4">Statut</th>
                <th className="w-[15%] px-5 py-4">Montant</th>
                <th className="w-[15%] px-5 py-4">Facture</th>
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <tr
                      key={`skeleton-${index}`}
                      className="border-t border-[#e4e7ec]"
                    >
                      <td className="px-5 py-5" colSpan={5}>
                        <div className="h-8 rounded-2xl bg-[#ecf2ff]" />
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
                        className="border-t border-[#e4e7ec] text-sm text-[#475467]"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-start gap-3">
                            <span
                              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${service.wrapper}`}
                            >
                              <ServiceIcon className="h-4 w-4" />
                            </span>
                            <div className="min-w-0 overflow-hidden">
                              <p className="truncate font-semibold text-[#161f32]">
                                {row.serviceLabel}
                              </p>
                              <p className="truncate text-xs text-[#5f739b]">
                                {row.artisanName}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-[#4d669f]">
                          {row.dateLabel}
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}
                          >
                            <CircleDot className="h-3 w-3" />
                            {status.label}
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4">
                          <p
                            className={`text-right text-[18px] font-semibold sm:text-[24px] ${status.amountClassName}`}
                          >
                            {formatAmount(row.amount)}
                          </p>
                          <p
                            className={`text-right text-[18px] font-semibold sm:text-[24px] ${status.amountClassName}`}
                          >
                            TND
                          </p>
                        </td>
                        <td className="px-5 py-5">
                          <button
                            type="button"
                            onClick={onExport}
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
                    colSpan={5}
                  >
                    Aucune facture trouvee pour les filtres actuels.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </div>

      {totalPages > 1 ? (
        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#e6ecf5] px-4 py-3 sm:px-5">
          <button
            type="button"
            onClick={() => onChangePage(page - 1)}
            disabled={page <= 1}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-50"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          {pagination.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => onChangePage(item)}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border text-sm font-semibold ${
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
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-50"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}
    </section>
  );
}
