"use client";

import NotificationHeader from "./NotificationHeader";
import { useArtisanNotification } from "../hooks/useArtisanNotification";
import NotificationList from "./NotificationList";

// La page des notifications pour voir les nouveaux messages ou alertes. C est tres simple: un en-tete et une liste en dessous. 
export default function NotificationPageContent() {
  const {
    notifications,
    unreadCount,
    loading,
    error,
    markAsRead,
    markAllAsRead,
  } = useArtisanNotification();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1200px] rounded-[28px] bg-[#f4f7fd] p-6">
        <NotificationHeader unreadCount={unreadCount} onReadAll={() => { if (markAllAsRead) void markAllAsRead(); }} />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        <NotificationList notifications={notifications} loading={loading} onMarkAsRead={(id) => { if (markAsRead) void markAsRead(id); }} />
      </div>
    </section>
  );
}
