import { Bell } from "lucide-react";

import { NOTIFICATION_ROWS } from "../../constants";
import type {
  NotificationChannel,
  NotificationKey,
  NotificationState,
} from "../../types";

type NotificationPreferencesCardProps = {
  notifications: NotificationState;
  notificationEvents: {
    reservation: number;
    messages: number;
    offers: number;
  };
  onToggle: (key: NotificationKey, channel: NotificationChannel) => void;
};

function getRowCount(
  key: NotificationKey,
  events: NotificationPreferencesCardProps["notificationEvents"],
): number {
  if (key === "reservation") {
    return events.reservation;
  }
  if (key === "messages") {
    return events.messages;
  }
  return events.offers;
}

export default function NotificationPreferencesCard({
  notifications,
  notificationEvents,
  onToggle,
}: NotificationPreferencesCardProps) {
  return (
    <article className="rounded-xl border border-[#dbe5f6] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <div className="mb-3 flex items-start gap-3">
        <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff2e8] text-[#ff6b00]">
          <Bell className="h-4 w-4" />
        </span>
        <div>
          <h2 className="text-xl font-bold leading-tight text-[#101828]">
            Preferences de notification
          </h2>
          <p className="text-[13px] text-[#5f739b]">
            Choisissez comment vous souhaitez etre informe.
          </p>
        </div>
      </div>

      <div className="overflow-hidden rounded-lg border border-[#e8edf7]">
        <div className="grid grid-cols-[2.1fr_repeat(3,minmax(0,1fr))] gap-1 bg-[#f7faff] px-4 py-2">
          <p className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
            Type de notification
          </p>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
            Email
          </p>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
            SMS
          </p>
          <p className="text-center text-[11px] font-semibold uppercase tracking-[0.04em] text-[#96aacd]">
            Push
          </p>
        </div>

        {NOTIFICATION_ROWS.map((row) => (
          <div
            key={row.key}
            className="grid grid-cols-[2.1fr_repeat(3,minmax(0,1fr))] items-center gap-1 border-t border-[#edf2fb] px-4 py-2.5"
          >
            <div className="pr-2">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-[#2b3f62]">
                  {row.label}
                </p>
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#edf3ff] px-1.5 text-[10px] font-semibold text-[#315ebd]">
                  {getRowCount(row.key, notificationEvents)}
                </span>
              </div>
              <p className="text-[11px] text-[#8aa0c5]">{row.subtitle}</p>
            </div>

            {(["email", "sms", "push"] as const).map((channel) => (
              <label
                key={`${row.key}-${channel}`}
                className="flex items-center justify-center"
              >
                <input
                  type="checkbox"
                  checked={notifications[row.key][channel]}
                  onChange={() => onToggle(row.key, channel)}
                  className="h-3.5 w-3.5 rounded border-[#c5d3eb] text-[#1c5fd4] focus:ring-[#1c5fd4]"
                />
              </label>
            ))}
          </div>
        ))}
      </div>
    </article>
  );
}
