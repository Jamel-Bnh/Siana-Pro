import NotificationItemCard from "./NotificationItemCard";

type NotificationListProps = {
  notifications: Array<{
    id: string;
    title: string;
    message: string;
    created_at: number;
    read: boolean;
  }>;
  loading: boolean;
  onMarkAsRead: (id: string) => void;
};

export default function NotificationList({ notifications, loading, onMarkAsRead }: NotificationListProps) {
  return (
    <div className="space-y-4">
      {loading
        ? Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="h-24 rounded-2xl bg-white" />
          ))
        : notifications.map((item) => (
            <NotificationItemCard key={item.id} item={item} onMarkAsRead={onMarkAsRead} />
          ))}

      {!loading && notifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#d0d5dd] bg-white px-4 py-8 text-center text-sm text-[#667085]">
          Aucune notification pour le moment.
        </div>
      ) : null}
    </div>
  );
}
