type HistoriqueCustomer = {
  name?: string;
  username?: string;
};

type HistoriqueRow = {
  id: number;
  customer?: HistoriqueCustomer | null;
  customer_id: number;
  service_label: string;
  updated_at: number;
  total_price: number;
  status: string;
};

type HistoriqueTableProps = {
  rows: HistoriqueRow[];
  loading: boolean;
};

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

export default function HistoriqueTable({ rows, loading }: HistoriqueTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#dce3f1] bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#f8fafc] text-xs uppercase text-[#667085]">
          <tr>
            <th className="px-4 py-3">Client</th>
            <th className="px-4 py-3">Service</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Montant</th>
            <th className="px-4 py-3">Statut</th>
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 6 }).map((_, index) => (
                <tr key={index} className="border-t border-[#eef2f7]">
                  <td className="px-4 py-3" colSpan={5}>
                    <div className="h-7 rounded-lg bg-[#f3f6fb]" />
                  </td>
                </tr>
              ))
            : rows.map((row) => (
                <tr key={row.id} className="border-t border-[#eef2f7] text-[#344054]">
                  <td className="px-4 py-3">{row.customer?.name || row.customer?.username || `#${row.customer_id}`}</td>
                  <td className="px-4 py-3">{row.service_label || "Service"}</td>
                  <td className="px-4 py-3">{formatDate(row.updated_at)}</td>
                  <td className="px-4 py-3">{Math.round(row.total_price || 0)} TND</td>
                  <td className="px-4 py-3">{row.status}</td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}
