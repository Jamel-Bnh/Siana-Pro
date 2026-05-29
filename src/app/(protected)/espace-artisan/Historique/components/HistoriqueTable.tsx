import { EllipsisVertical, CircleCheckBig, Clock3 } from "lucide-react";
import clsx from "clsx";

type HistoriqueCustomer = {
  name?: string;
  username?: string;
};

type HistoriqueRow = {
  id: number;
  customer?: HistoriqueCustomer | null;
  customer_id: number;
  service_label: string;
  payment_status?: string;
  updated_at: number;
  scheduled_at?: number;
  total_price: number;
  status: string;
};

type HistoriqueTableProps = {
  rows: HistoriqueRow[];
  loading: boolean;
};

const PAGE_SIZE = 5;

function formatDate(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "-";
  }

  return new Date(unixTimestamp * 1000).toLocaleDateString("fr-TN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatAmount(value: number) {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

function getPaymentLabel(row: HistoriqueRow) {
  if (row.payment_status === "paid") {
    return { label: "Payé", className: "bg-[#dff5e7] text-[#13a05e]", Icon: CircleCheckBig };
  }

  if (row.payment_status === "pending") {
    return { label: "En attente", className: "bg-[#fff1db] text-[#d98a15]", Icon: Clock3 };
  }

  if (row.status === "cancelled") {
    return { label: "Annulé", className: "bg-slate-100 text-slate-500", Icon: Clock3 };
  }

  return { label: row.payment_status || row.status, className: "bg-slate-100 text-slate-500", Icon: Clock3 };
}

export default function HistoriqueTable({ rows, loading }: HistoriqueTableProps) {
  const visibleRows = rows.slice(0, PAGE_SIZE);
  const totalPages = Math.max(1, Math.ceil(rows.length / PAGE_SIZE));

  return (
    <article className="overflow-hidden rounded-[20px] border border-slate-200/80 bg-white shadow-[0_12px_34px_rgba(15,23,42,0.06)]">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#f8fafc] text-[11px] uppercase tracking-[0.18em] text-[#6b7890]">
            <tr>
              <th className="px-5 py-4 sm:px-6">Client</th>
              <th className="px-5 py-4 sm:px-6">Service effectué</th>
              <th className="px-5 py-4 sm:px-6">Date</th>
              <th className="px-5 py-4 sm:px-6">Montant</th>
              <th className="px-5 py-4 sm:px-6">Statut</th>
              <th className="px-5 py-4 sm:px-6" />
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index} className="border-t border-slate-100">
                    <td className="px-5 py-4 sm:px-6" colSpan={6}>
                      <div className="h-8 rounded-xl bg-slate-100" />
                    </td>
                  </tr>
                ))
              : visibleRows.map((row, index) => {
                  const payment = getPaymentLabel(row);
                  const initial = (row.customer?.name || row.customer?.username || "?").trim().charAt(0).toUpperCase();
                  const accentClasses = ["bg-[#e9eefc] text-[#4160c9]", "bg-[#ffe7dc] text-[#d96f3a]", "bg-[#edf6e8] text-[#3a8b57]", "bg-[#f0ecff] text-[#6952d6]", "bg-[#f8e9ef] text-[#bb5a86]"];
                  const accent = accentClasses[index % accentClasses.length];

                  return (
                    <tr key={row.id} className="border-t border-slate-100 text-slate-700">
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className={clsx("flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold", accent)}>
                            {initial}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{row.customer?.name || row.customer?.username || `Client #${row.customer_id}`}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 sm:px-6">
                        <div>
                          <p className="font-semibold text-slate-900">{row.service_label || "Mission"}</p>
                          <p className="text-[11px] text-[#4b67aa]">{row.service_label || "Service"}</p>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-[#4b67aa] sm:px-6">{formatDate(row.updated_at)}</td>
                      <td className="px-5 py-4 font-semibold text-slate-900 sm:px-6">{formatAmount(row.total_price)} TND</td>
                      <td className="px-5 py-4 sm:px-6">
                        <span className={clsx("inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-semibold", payment.className)}>
                          <payment.Icon size={12} />
                          {payment.label}
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right sm:px-6">
                        <button className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600">
                          <EllipsisVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 border-t border-slate-100 px-5 py-4 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <span className="font-semibold uppercase tracking-[0.18em] text-[#4b67aa]">Page 1 sur {totalPages}</span>

        <div className="flex items-center gap-2">
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50">‹</button>
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#2251df] text-white">1</button>
          {totalPages > 1 ? (
            <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50">2</button>
          ) : null}
          {totalPages > 2 ? (
            <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50">3</button>
          ) : null}
          <button className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 hover:bg-slate-50">›</button>
        </div>
      </div>
    </article>
  );
}
