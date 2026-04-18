type NotificationHeaderProps = {
  unreadCount: number;
  onReadAll: () => void;
};

export default function NotificationHeader({ unreadCount, onReadAll }: NotificationHeaderProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-[#101828]">Notifications</h1>
        <p className="mt-2 text-sm text-[#667085]">Consultez vos alertes en temps reel.</p>
      </div>

      <div className="flex items-center gap-2">
        <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
          Non lues: {unreadCount}
        </span>
        <button
          type="button"
          onClick={onReadAll}
          className="inline-flex h-10 items-center rounded-xl bg-[#1d4ed8] px-4 text-sm font-semibold text-white hover:bg-[#163fb3]"
        >
          Tout marquer lu
        </button>
      </div>
    </div>
  );
}
