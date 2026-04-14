type StatusBadgeProps = {
  status?: string;
};

export default function StatusBadge({ status }: StatusBadgeProps) {
  const styles =
    status === "approved"
      ? "border-[#abefc6] bg-[#ecfdf3] text-[#067647]"
      : status === "rejected"
        ? "border-[#fecdca] bg-[#fef3f2] text-[#b42318]"
        : "border-[#fedf89] bg-[#fffaeb] text-[#b54708]";

  const label =
    status === "approved"
      ? "Approuvee"
      : status === "rejected"
        ? "Refusee"
        : "En attente";

  return (
    <span
      className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${styles}`}
    >
      {label}
    </span>
  );
}
