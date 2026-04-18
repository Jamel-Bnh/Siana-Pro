type NotificationItemCardProps = {
  item: {
    id: string;
    title: string;
    message: string;
    created_at: number;
    read: boolean;
  };
  onMarkAsRead: (id: string) => void;
};

function formatDate(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "-";
  }

  return new Date(unixTimestamp * 1000).toLocaleString("fr-TN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function NotificationItemCard({ item, onMarkAsRead }: NotificationItemCardProps) {
  return (
    <article className="rounded-2xl border border-[#dce3f1] bg-white p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold text-[#101828]">{item.title}</p>
          <p className="mt-1 text-sm text-[#475467]">{item.message}</p>
          <p className="mt-2 text-xs text-[#98a2b3]">{formatDate(item.created_at)}</p>
        </div>

        <div className="flex items-center gap-2">
          {!item.read ? (
            <button
              type="button"
              onClick={() => onMarkAsRead(item.id)}
              className="rounded-xl bg-[#eef4ff] px-3 py-1.5 text-xs font-semibold text-[#1d4ed8] hover:bg-[#dfe9ff]"
            >
              Marquer lu
            </button>
          ) : (
            <span className="rounded-full bg-[#ecfdf3] px-3 py-1 text-xs font-semibold text-[#027a48]">Lu</span>
          )}
        </div>
      </div>
    </article>
  );
}
