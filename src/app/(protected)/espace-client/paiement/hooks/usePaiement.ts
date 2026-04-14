"use client";

import { useCallback, useEffect, useMemo, useState } from "react";

import { apiClient } from "@/lib/api-client";
import type { SavedPaymentMethod } from "@/types/billing";
import type {
  OrderFlowType,
  OrderQuoteStatus,
  ReservationPaymentStatus,
} from "@/types/orders";

type InvoicePartner = {
  id: number;
  username: string;
  name: string;
  avatar: string;
};

type InvoiceHistoryItem = {
  order_id: number;
  reference: string;
  invoice_number: string;
  issued_at: number;
  amount: number;
  flow_type: OrderFlowType;
  quote_status: OrderQuoteStatus;
  payment_status: ReservationPaymentStatus;
  payment_method: string;
  payment_reference: string;
  service_id: number;
  service_label: string;
  partner_id: number;
  partner: InvoicePartner;
  address: string;
  notes: string;
};

type InvoiceSummary = {
  year: number;
  currency: string;
  invoice_count: number;
  paid_invoice_count: number;
  pending_invoice_count: number;
  failed_invoice_count: number;
  total_paid_amount: number;
  siana_club_savings: number;
  savings_rate: number;
};

type InvoiceListResponse = {
  status: string;
  page: number;
  limit: number;
  count: number;
  total: number;
  data: InvoiceHistoryItem[];
};

type InvoiceSummaryResponse = {
  status: string;
  data: InvoiceSummary;
};

type PaymentMethodsResponse = {
  status: string;
  data: SavedPaymentMethod[];
};

type FiltersDraft = {
  q: string;
  dateFrom: string;
  dateTo: string;
};

export type PaymentMethodFormValues = {
  type: "card" | "wallet";
  provider: string;
  label: string;
  last4: string;
  expMonth: string;
  expYear: string;
  walletEmail: string;
  walletPhone: string;
  isDefault: boolean;
};

export type FactureRow = {
  orderId: number;
  reference: string;
  dateLabel: string;
  serviceLabel: string;
  artisanName: string;
  artisanAvatar: string | null;
  amount: number;
  flowType: OrderFlowType;
  quoteStatus: OrderQuoteStatus;
  paymentStatus: ReservationPaymentStatus;
  paymentMethod: string;
  paymentReference: string;
};

const PAGE_SIZE = 6;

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

  return value.startsWith("/") ? value : null;
}

function formatIssuedDate(unix: number): string {
  if (!unix || unix <= 0) {
    return "-";
  }

  return new Date(unix * 1000).toLocaleDateString("fr-TN", {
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

function sanitizePaymentMethodForm(values: PaymentMethodFormValues) {
  return {
    type: values.type,
    provider: values.provider.trim(),
    label: values.label.trim(),
    last4: values.last4.trim(),
    exp_month: values.expMonth.trim(),
    exp_year: values.expYear.trim(),
    wallet_email: values.walletEmail.trim(),
    wallet_phone: values.walletPhone.trim(),
    is_default: values.isDefault,
  };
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
  const [paymentMethods, setPaymentMethods] = useState<SavedPaymentMethod[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [savingMethod, setSavingMethod] = useState(false);

  const summaryYear = useMemo(() => getSummaryYear(appliedFilters), [appliedFilters]);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    const params: Record<string, string | number> = {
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
      const [invoiceRes, summaryRes, paymentMethodsRes] = await Promise.all([
        apiClient.get<InvoiceListResponse>("/api/orders/my-invoices", { params }),
        apiClient.get<InvoiceSummaryResponse>("/api/orders/my-invoices/summary", {
          params: { year: summaryYear },
        }),
        apiClient.get<PaymentMethodsResponse>("/api/user/payment-methods"),
      ]);

      setInvoices(invoiceRes.data.data ?? []);
      setTotal(Number(invoiceRes.data.total ?? 0));
      setSummary(summaryRes.data.data ?? emptySummary(summaryYear));
      setPaymentMethods(paymentMethodsRes.data.data ?? []);
    } catch (loadError) {
      setError(
        getErrorMessage(loadError, "Impossible de charger les donnees de paiement."),
      );
      setInvoices([]);
      setTotal(0);
      setSummary(emptySummary(summaryYear));
      setPaymentMethods([]);
    } finally {
      setLoading(false);
    }
  }, [appliedFilters.dateFrom, appliedFilters.dateTo, appliedFilters.q, page, summaryYear]);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const rows = useMemo<FactureRow[]>(() => {
    return invoices.map((invoice) => ({
      orderId: invoice.order_id,
      reference: invoice.reference || invoice.invoice_number || `FA-${invoice.order_id}`,
      dateLabel: formatIssuedDate(invoice.issued_at),
      serviceLabel: invoice.service_label || "Service",
      artisanName:
        invoice.partner?.name ||
        invoice.partner?.username ||
        "Artisan",
      artisanAvatar: normalizeAvatarUrl(invoice.partner?.avatar),
      amount: Number(invoice.amount || 0),
      flowType: invoice.flow_type,
      quoteStatus: invoice.quote_status,
      paymentStatus: invoice.payment_status,
      paymentMethod: invoice.payment_method,
      paymentReference: invoice.payment_reference,
    }));
  }, [invoices]);

  const defaultPaymentMethod = useMemo(() => {
    return paymentMethods.find((method) => method.is_default) ?? paymentMethods[0] ?? null;
  }, [paymentMethods]);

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

  const createPaymentMethod = useCallback(
    async (values: PaymentMethodFormValues) => {
      setSavingMethod(true);
      try {
        await apiClient.post("/api/user/payment-methods", {
          body: sanitizePaymentMethodForm(values),
        });
        await loadData();
      } catch (saveError) {
        throw new Error(
          getErrorMessage(saveError, "Impossible d'ajouter ce moyen de paiement."),
        );
      } finally {
        setSavingMethod(false);
      }
    },
    [loadData],
  );

  const updatePaymentMethod = useCallback(
    async (methodId: number, values: PaymentMethodFormValues) => {
      setSavingMethod(true);
      try {
        await apiClient.put(`/api/user/payment-methods/${methodId}`, {
          body: sanitizePaymentMethodForm(values),
        });
        await loadData();
      } catch (saveError) {
        throw new Error(
          getErrorMessage(saveError, "Impossible de modifier ce moyen de paiement."),
        );
      } finally {
        setSavingMethod(false);
      }
    },
    [loadData],
  );

  const deletePaymentMethod = useCallback(
    async (methodId: number) => {
      setSavingMethod(true);
      try {
        await apiClient.delete(`/api/user/payment-methods/${methodId}`);
        await loadData();
      } catch (deleteError) {
        throw new Error(
          getErrorMessage(deleteError, "Impossible de supprimer ce moyen de paiement."),
        );
      } finally {
        setSavingMethod(false);
      }
    },
    [loadData],
  );

  const makeDefaultPaymentMethod = useCallback(
    async (methodId: number) => {
      setSavingMethod(true);
      try {
        await apiClient.put(`/api/user/payment-methods/${methodId}/default`, {
          body: {},
        });
        await loadData();
      } catch (defaultError) {
        throw new Error(
          getErrorMessage(defaultError, "Impossible de definir ce moyen par defaut."),
        );
      } finally {
        setSavingMethod(false);
      }
    },
    [loadData],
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
    savingMethod,
    draftFilters,
    page,
    total,
    totalPages,
    rows,
    summary,
    summaryYear,
    paymentMethods,
    defaultPaymentMethod,
    visibleStart,
    visibleEnd,
    applyFilters,
    updateSearch,
    updateDateFrom,
    updateDateTo,
    changePage,
    createPaymentMethod,
    updatePaymentMethod,
    deletePaymentMethod,
    makeDefaultPaymentMethod,
    exportCsv,
    printStatement,
    refresh: loadData,
  };
}
