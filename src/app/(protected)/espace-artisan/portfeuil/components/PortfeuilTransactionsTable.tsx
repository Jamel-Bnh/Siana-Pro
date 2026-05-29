import { ArrowUpRight, ArrowDownRight, Percent, ReceiptText } from "lucide-react";
import clsx from "clsx";

type PortfeuilTransactionsTableProps = {
  transactions: Array<{
    id: number;
    service_label: string;
    total_price: number;
    payment_status: string;
    payment_method?: string;
    flow_type?: string;
    status?: string;
    customer?: {
      name?: string;
      username?: string;
    };
    created_at?: number;
    paid_at?: number;
  }>;
  loading: boolean;
};

function formatDate(timestamp?: number) {
  if (!timestamp) {
    return "—";
  }

  return new Intl.DateTimeFormat("fr-TN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(timestamp * 1000));
}

function formatAmount(amount: number) {
  return new Intl.NumberFormat("fr-FR", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

function paymentBadge(paymentStatus: string) {
  switch (paymentStatus) {
    case "paid":
      return "bg-[#def6e7] text-[#12985c]";
    case "pending":
      return "bg-[#fff0d8] text-[#d58515]";
    case "failed":
      return "bg-[#ffe2e0] text-[#d53d3d]";
    default:
      return "bg-slate-100 text-slate-500";
  }
}

export default function PortfeuilTransactionsTable({ transactions, loading }: PortfeuilTransactionsTableProps) {
  const rows = transactions.slice(0, 10);

  return (
    <article className="mt-4 overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_12px_34px_rgba(15,23,42,0.06)]">
      <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
        <h2 className="text-[18px] font-semibold text-slate-950">Historique des transactions</h2>
        <button className="rounded-xl bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-500 transition-colors hover:bg-slate-100">
          Toutes les activités
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-[#f8fafc] text-[11px] uppercase tracking-[0.18em] text-[#6b7890]">
            <tr>
              <th className="px-5 py-4 sm:px-6">Transaction</th>
              <th className="px-5 py-4 sm:px-6">Date</th>
              <th className="px-5 py-4 sm:px-6">Type</th>
              <th className="px-5 py-4 sm:px-6">Montant</th>
              <th className="px-5 py-4 sm:px-6">Statut</th>
            </tr>
          </thead>
          <tbody>
            {loading
              ? Array.from({ length: 4 }).map((_, index) => (
                  <tr key={index} className="border-t border-slate-100">
                    <td className="px-5 py-4 sm:px-6" colSpan={5}>
                      <div className="h-7 rounded-lg bg-slate-100" />
                    </td>
                  </tr>
                ))
              : rows.map((row, index) => {
                  const isPaid = row.payment_status === "paid";
                  const isServiceFee = row.flow_type === "quote" || row.service_label.toLowerCase().includes("commission") || row.service_label.toLowerCase().includes("fee");
                  const sign = isPaid ? "+" : isServiceFee ? "-" : row.total_price >= 0 ? "+" : "-";
                  const amountClass = isPaid ? "text-emerald-600" : isServiceFee ? "text-red-500" : "text-slate-900";
                  const iconBg = ["bg-emerald-50 text-emerald-600", "bg-blue-50 text-blue-600", "bg-red-50 text-red-600", "bg-amber-50 text-amber-600"][index % 4];
                  const Icon = [ArrowUpRight, ArrowDownRight, Percent, ReceiptText][index % 4];
                  const name = row.customer?.name || row.customer?.username || row.service_label;

                  return (
                    <tr key={row.id} className="border-t border-slate-100 text-slate-700">
                      <td className="px-5 py-4 sm:px-6">
                        <div className="flex items-center gap-3">
                          <div className={clsx("flex h-10 w-10 shrink-0 items-center justify-center rounded-full", iconBg)}>
                            <Icon size={18} />
                          </div>
                          <div>
                            <p className="font-semibold text-slate-900">{row.service_label || "Transaction"}</p>
                            <p className="text-[11px] text-slate-500">Client: {name}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-500 sm:px-6">{formatDate(row.paid_at || row.created_at)}</td>
                      <td className="px-5 py-4 text-slate-700 sm:px-6">
                        {isServiceFee ? "Service Fee" : row.payment_status === "paid" ? "Paiement reçu" : "Retrait"}
                      </td>
                      <td className={clsx("px-5 py-4 font-semibold sm:px-6", amountClass)}>
                        {sign} {formatAmount(row.total_price)} TND
                      </td>
                      <td className="px-5 py-4 sm:px-6">
                        <span className={clsx("inline-flex rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em]", paymentBadge(row.payment_status))}>
                          {row.payment_status === "paid" ? "Complété" : row.payment_status === "pending" ? "En attente" : row.payment_status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-center border-t border-slate-100 px-5 py-4">
        <button className="text-sm font-semibold text-[#2251df] hover:underline">Voir tout l’historique</button>
      </div>
    </article>
  );
}
