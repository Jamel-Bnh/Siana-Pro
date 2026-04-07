"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import { api } from "@/lib/constants";
import type { PublicArtisan } from "@/types/public-services";

type PaymentStatus = "pending" | "paid" | "failed";

interface InvoicePartner {
  id: number;
  username: string;
  name: string;
  avatar: string;
}

interface InvoiceHistoryItem {
  order_id: number;
  reference: string;
  invoice_number: string;
  issued_at: number;
  amount: number;
  payment_status: PaymentStatus;
  payment_method: string;
  payment_reference: string;
  service_id: number;
  partner_id: number;
  partner: InvoicePartner;
  address: string;
  notes: string;
}

interface InvoiceSummary {
  year: number;
  currency: string;
  invoice_count: number;
  paid_invoice_count: number;
  pending_invoice_count: number;
  failed_invoice_count: number;
  total_paid_amount: number;
  siana_club_savings: number;
  savings_rate: number;
}

interface InvoiceListResponse {
  status: string;
  page: number;
  limit: number;
  count: number;
  total: number;
  data: InvoiceHistoryItem[];
}

interface InvoiceSummaryResponse {
  status: string;
  data: InvoiceSummary;
}

function emptySummary(year: number): InvoiceSummary {
  return {
    year,
    currency: "TND",
    invoice_count: 0,
    paid_invoice_count: 0,
    pending_invoice_count: 0,
    failed_invoice_count: 0,
    total_paid_amount: 0,
    siana_club_savings: 0,
    savings_rate: 0,
  };
}

interface SingleResponse<T> {
  status: string;
  data: T;
}

interface FiltersDraft {
  q: string;
  dateFrom: string;
  dateTo: string;
}

export interface FactureRow {
  orderId: number;
  reference: string;
  dateLabel: string;
  serviceLabel: string;
  serviceIconPath: string;
  artisanName: string;
  artisanAvatar: string | null;
  amount: number;
  paymentStatus: PaymentStatus;
  paymentMethod: string;
  paymentReference: string;
}

const PAGE_SIZE = 4;

function getErrorMessage(error: unknown, fallback: string) {
  if (error && typeof error === "object" && "message" in error) {
    return String((error as { message?: unknown }).message || fallback);
  }

  return fallback;
}

function parseYearFromDate(raw: string): number | null {
  if (!raw || raw.length < 4) {
    return null;
  }

  const parsed = Number.parseInt(raw.slice(0, 4), 10);
  return Number.isFinite(parsed) ? parsed : null;
}

function getSummaryYear(filters: FiltersDraft): number {
  return (
    parseYearFromDate(filters.dateFrom) ??
    parseYearFromDate(filters.dateTo) ??
    new Date().getUTCFullYear()
  );
}

function normalizeAvatarUrl(raw?: string): string | null {
  const value = (raw || "").trim();
  if (!value) {
    return null;
  }

  if (/^https?:\/\//i.test(value)) {
    return value;
  }

  if (value.startsWith("/")) {
    return `${api.replace(/\/$/, "")}${value}`;
  }

  return value;
}

function inferServiceLabel(
  artisan: PublicArtisan | null,
  notes: string,
  serviceId: number,
): string {
  const specialty = artisan?.specialty?.trim();
  if (specialty) {
    return specialty;
  }

  const text = (notes || "").toLowerCase();
  if (text.includes("plomb")) return "Plomberie";
  if (text.includes("elect") || text.includes("disjonct")) return "Electricite";
  if (text.includes("chauff")) return "Chauffage";
  if (text.includes("clim")) return "Climatisation";
  if (text.includes("peint")) return "Peinture";
  if (text.includes("platr") || text.includes("plaqu")) return "Platrerie";
  if (text.includes("carrel")) return "Carrelage";
  if (text.includes("menuis")) return "Menuiserie";
  if (text.includes("charp")) return "Charpente";
  if (text.includes("couv") || text.includes("toit")) return "Couverture";
  if (text.includes("macon") || text.includes("maçon")) return "Maconnerie";
  if (text.includes("jardin")) return "Jardinage";
  if (text.includes("serr")) return "Serrurerie";
  if (text.includes("vitre")) return "Vitrerie";
  if (text.includes("isol")) return "Isolation";
  if (text.includes("etanch")) return "Etancheite";
  if (text.includes("ramon")) return "Ramonnage";

  if (serviceId > 0) {
    return `Service #${serviceId}`;
  }

  return "Service";
}

function resolveServiceIcon(serviceLabel: string): string {
  const label = serviceLabel.toLowerCase();

  if (label.includes("plomb")) return "/Service-P/icons/plomberie.svg";
  if (label.includes("elect")) return "/Service-P/icons/electricite.svg";
  if (label.includes("chauff")) return "/Service-P/icons/chauffage.svg";
  if (label.includes("clim")) return "/Service-P/icons/climatisation.svg";
  if (label.includes("peint")) return "/Service-P/icons/peinture.svg";
  if (label.includes("platr") || label.includes("plaqu")) return "/Service-P/icons/platrerie.svg";
  if (label.includes("carrel")) return "/Service-P/icons/carrelage.svg";
  if (label.includes("menuis")) return "/Service-P/icons/menuiserie.svg";
  if (label.includes("charp")) return "/Service-P/icons/charpente.svg";
  if (label.includes("couv") || label.includes("toit")) return "/Service-P/icons/couverture.svg";
  if (label.includes("macon") || label.includes("maçon")) return "/Service-P/icons/maconnerie.svg";
  if (label.includes("jardin")) return "/Service-P/icons/jardinage.svg";
  if (label.includes("serr")) return "/Service-P/icons/serrurerie.svg";
  if (label.includes("vitre")) return "/Service-P/icons/vitrerie.svg";
  if (label.includes("isol")) return "/Service-P/icons/isolation.svg";
  if (label.includes("etanch")) return "/Service-P/icons/etancheite.svg";
  if (label.includes("ramon")) return "/Service-P/icons/ramonnage.svg";
  return "/Service-P/icons/bricolage.svg";
}

function formatIssuedDate(unix: number): string {
  if (!unix || unix <= 0) {
    return "-";
  }

  return new Date(unix * 1000).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatCsvValue(value: string | number): string {
  const text = String(value ?? "");
  if (!/[",\n]/.test(text)) {
    return text;
  }

  return `"${text.replace(/"/g, '""')}"`;
}

export function usePaiement() {
  const [draftFilters, setDraftFilters] = useState<FiltersDraft>({
    q: "",
    dateFrom: "",
    dateTo: "",
  });
  const [appliedFilters, setAppliedFilters] = useState<FiltersDraft>({
    q: "",
    dateFrom: "",
    dateTo: "",
  });

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [invoices, setInvoices] = useState<InvoiceHistoryItem[]>([]);
  const [summary, setSummary] = useState<InvoiceSummary | null>(null);
  const [artisanByPartnerId, setArtisanByPartnerId] = useState<
    Record<number, PublicArtisan>
  >({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const summaryYear = useMemo(() => getSummaryYear(appliedFilters), [appliedFilters]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params: Record<string, string | number | boolean | string[]> = {
      page,
      limit: PAGE_SIZE,
    };

    if (appliedFilters.q.trim()) {
      params.q = appliedFilters.q.trim();
    }

    if (appliedFilters.dateFrom) {
      params.date_from = appliedFilters.dateFrom;
    }

    if (appliedFilters.dateTo) {
      params.date_to = appliedFilters.dateTo;
    }

    try {
      const [invoiceRes, summaryRes] = await Promise.allSettled([
        apiClient.get<InvoiceListResponse>("/api/orders/my-invoices", { params }),
        apiClient.get<InvoiceSummaryResponse>("/api/orders/my-invoices/summary", {
          params: { year: summaryYear },
        }),
      ]);

      if (invoiceRes.status !== "fulfilled") {
        const invoiceErrorMessage = getErrorMessage(
          invoiceRes.reason,
          "Impossible de charger la liste des factures.",
        );
        throw new Error(
          `Erreur lors du chargement des factures: ${invoiceErrorMessage}`,
        );
      }

      const listPayload = invoiceRes.value.data;
      const items = listPayload.data ?? [];
      setInvoices(items);
      setTotal(Number(listPayload.total ?? 0));

      if (summaryRes.status === "fulfilled") {
        setSummary(summaryRes.value.data.data ?? emptySummary(summaryYear));
      } else {
        setSummary(emptySummary(summaryYear));
      }

      const partnerIds = Array.from(new Set(items.map((item) => item.partner_id))).filter(
        (id) => Number.isFinite(id) && id > 0,
      );

      if (partnerIds.length === 0) {
        setArtisanByPartnerId({});
      } else {
        const results = await Promise.allSettled(
          partnerIds.map((partnerId) =>
            apiClient.get<SingleResponse<PublicArtisan>>(
              `/api/public/artisans/${partnerId}`,
            ),
          ),
        );

        const next: Record<number, PublicArtisan> = {};
        results.forEach((result, index) => {
          if (result.status === "fulfilled") {
            next[partnerIds[index]] = result.value.data.data;
          }
        });

        setArtisanByPartnerId(next);
      }
    } catch (loadError) {
      setError(
        getErrorMessage(
          loadError,
          "Impossible de charger les donnees de facturation.",
        ),
      );
      setInvoices([]);
      setTotal(0);
      setSummary(emptySummary(summaryYear));
      setArtisanByPartnerId({});
    } finally {
      setLoading(false);
    }
  }, [appliedFilters.dateFrom, appliedFilters.dateTo, appliedFilters.q, page, summaryYear]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const rows = useMemo<FactureRow[]>(() => {
    return invoices.map((invoice) => {
      const artisan = artisanByPartnerId[invoice.partner_id] ?? null;
      const serviceLabel = inferServiceLabel(
        artisan,
        invoice.notes,
        invoice.service_id,
      );

      return {
        orderId: invoice.order_id,
        reference: invoice.reference || invoice.invoice_number || `FA-${invoice.order_id}`,
        dateLabel: formatIssuedDate(invoice.issued_at),
        serviceLabel,
        serviceIconPath: resolveServiceIcon(serviceLabel),
        artisanName:
          artisan?.name ||
          invoice.partner?.name ||
          invoice.partner?.username ||
          "Artisan",
        artisanAvatar: normalizeAvatarUrl(artisan?.avatar || invoice.partner?.avatar),
        amount: Number(invoice.amount || 0),
        paymentStatus: invoice.payment_status,
        paymentMethod: invoice.payment_method,
        paymentReference: invoice.payment_reference,
      };
    });
  }, [artisanByPartnerId, invoices]);

  const applyFilters = useCallback(() => {
    setPage(1);
    setAppliedFilters(draftFilters);
  }, [draftFilters]);

  const updateSearch = useCallback((value: string) => {
    setDraftFilters((prev) => ({ ...prev, q: value }));
  }, []);

  const updateDateFrom = useCallback((value: string) => {
    setDraftFilters((prev) => ({ ...prev, dateFrom: value }));
  }, []);

  const updateDateTo = useCallback((value: string) => {
    setDraftFilters((prev) => ({ ...prev, dateTo: value }));
  }, []);

  const changePage = useCallback(
    (nextPage: number) => {
      const bounded = Math.max(1, Math.min(totalPages, nextPage));
      setPage(bounded);
    },
    [totalPages],
  );

  const exportCsv = useCallback(() => {
    if (rows.length === 0) {
      return;
    }

    const headers = [
      "Reference",
      "Date",
      "Service",
      "Artisan",
      "Montant TND",
      "Statut",
      "Mode",
      "Reference Paiement",
    ];

    const csvRows = rows.map((row) => [
      formatCsvValue(row.reference),
      formatCsvValue(row.dateLabel),
      formatCsvValue(row.serviceLabel),
      formatCsvValue(row.artisanName),
      formatCsvValue(Math.round(row.amount)),
      formatCsvValue(row.paymentStatus),
      formatCsvValue(row.paymentMethod || "-"),
      formatCsvValue(row.paymentReference || "-"),
    ]);

    const csv = [headers.join(","), ...csvRows.map((row) => row.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = `factures-${Date.now()}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  }, [rows]);

  const printStatement = useCallback(() => {
    window.print();
  }, []);

  const visibleStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const visibleEnd = total === 0 ? 0 : Math.min(page * PAGE_SIZE, total);

  return {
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
    refresh: loadData,
  };
}
