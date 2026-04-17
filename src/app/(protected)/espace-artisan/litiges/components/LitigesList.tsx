import LitigeCard from "./LitigeCard";

type LitigesListProps = {
  disputes: Array<{
    id: number;
    service_label: string;
    status: string;
    customer?: {
      name?: string;
      username?: string;
    } | null;
    customer_id: number;
    notes: string;
  }>;
  loading: boolean;
};

export default function LitigesList({ disputes, loading }: LitigesListProps) {
  return (
    <div className="space-y-4">
      {loading
        ? Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="h-28 rounded-2xl bg-white" />
          ))
        : disputes.map((item) => <LitigeCard key={item.id} dispute={item} />)}

      {!loading && disputes.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#d0d5dd] bg-white px-4 py-8 text-center text-sm text-[#667085]">
          Aucun litige pour le moment.
        </div>
      ) : null}
    </div>
  );
}
