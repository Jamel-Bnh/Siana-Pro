import { CalendarDays, Clock3, MapPin } from "lucide-react";

export type CalendrierEvent = {
  id: number;
  service_label: string;
  customer?: {
    name?: string;
    username?: string;
  } | null;
  customer_id: number;
  status: string;
  scheduled_at: number;
  flow_type: string;
  address: string;
};

function formatDate(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "Date non definie";
  }

  return new Date(unixTimestamp * 1000).toLocaleString("fr-TN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

type CalendrierEventCardProps = {
  event: CalendrierEvent;
};

export default function CalendrierEventCard({ event }: CalendrierEventCardProps) {
  return (
    <article className="rounded-2xl border border-[#dce3f1] bg-white p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-lg font-semibold text-[#101828]">{event.service_label || "Intervention"}</p>
          <p className="mt-1 text-sm text-[#667085]">
            Client: {event.customer?.name || event.customer?.username || `#${event.customer_id}`}
          </p>
        </div>
        <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">{event.status}</span>
      </div>

      <div className="mt-4 grid gap-2 text-sm text-[#475467] md:grid-cols-3">
        <p className="inline-flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-[#98a2b3]" />
          {formatDate(event.scheduled_at)}
        </p>
        <p className="inline-flex items-center gap-2">
          <Clock3 className="h-4 w-4 text-[#98a2b3]" />
          {event.flow_type === "quote" ? "Devis" : "Reservation"}
        </p>
        <p className="inline-flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[#98a2b3]" />
          {event.address || "Adresse non renseignee"}
        </p>
      </div>
    </article>
  );
}
