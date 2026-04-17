type LitigeCardProps = {
  dispute: {
    id: number;
    service_label: string;
    status: string;
    customer?: {
      name?: string;
      username?: string;
    } | null;
    customer_id: number;
    notes: string;
  };
};

export default function LitigeCard({ dispute }: LitigeCardProps) {
  return (
    <article className="rounded-2xl border border-[#fecdca] bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-base font-semibold text-[#101828]">{dispute.service_label || "Mission"}</p>
        <span className="rounded-full bg-[#fff1f3] px-3 py-1 text-xs font-semibold text-[#b42318]">
          {dispute.status === "cancelled" ? "Annule" : "Devis refuse"}
        </span>
      </div>
      <p className="mt-2 text-sm text-[#667085]">
        Client: {dispute.customer?.name || dispute.customer?.username || `#${dispute.customer_id}`}
      </p>
      <p className="mt-1 text-sm text-[#475467]">{dispute.notes || "Aucun detail supplementaire."}</p>
    </article>
  );
}
