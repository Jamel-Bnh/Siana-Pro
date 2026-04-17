type PortfeuilTransactionsTableProps = {
  transactions: Array<{
    id: number;
    service_label: string;
    total_price: number;
    payment_status: string;
  }>;
  loading: boolean;
};

export default function PortfeuilTransactionsTable({ transactions, loading }: PortfeuilTransactionsTableProps) {
  return (
    <article className="mt-4 overflow-hidden rounded-2xl border border-[#dce3f1] bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-[#f8fafc] text-xs uppercase text-[#667085]">
          <tr>
            <th className="px-4 py-3">Mission</th>
            <th className="px-4 py-3">Montant</th>
            <th className="px-4 py-3">Paiement</th>
          </tr>
        </thead>
        <tbody>
          {loading
            ? Array.from({ length: 5 }).map((_, index) => (
                <tr key={index} className="border-t border-[#eef2f7]">
                  <td className="px-4 py-3" colSpan={3}>
                    <div className="h-7 rounded-lg bg-[#f3f6fb]" />
                  </td>
                </tr>
              ))
            : transactions.slice(0, 10).map((row) => (
                <tr key={row.id} className="border-t border-[#eef2f7] text-[#344054]">
                  <td className="px-4 py-3">{row.service_label || "Mission"}</td>
                  <td className="px-4 py-3">{Math.round(row.total_price || 0)} TND</td>
                  <td className="px-4 py-3">{row.payment_status}</td>
                </tr>
              ))}
        </tbody>
      </table>
    </article>
  );
}
