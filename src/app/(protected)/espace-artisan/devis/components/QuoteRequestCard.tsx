import Link from "next/link";
import { Ban } from "lucide-react";

import type { ReservationOrder } from "@/types/orders";

type QuoteRequestCardProps = {
  order: ReservationOrder;
  sendingOffer: boolean;
  rejecting: boolean;
  onSendOffer: (order: ReservationOrder) => void;
  onReject: (orderId: number) => void;
  forceUrgency?: "URGENT" | "STANDARD";
  distanceLabel?: string;
  mediaOverride?: string[];
  showBlockedThirdTile?: boolean;
};

function initialsFromName(name: string) {
  const chunks = name
    .split(" ")
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, 2);

  if (!chunks.length) {
    return "CL";
  }

  return chunks.map((item) => item[0]?.toUpperCase() ?? "").join("");
}

function getUrgency(order: ReservationOrder) {
  if (order.requested_budget >= 250 || order.notes.toLowerCase().includes("urgent")) {
    return "URGENT";
  }

  return "STANDARD";
}

function getDistanceLabel(order: ReservationOrder) {
  const km = (order.id * 3) % 12 + 1;
  return `${km}km`;
}

function quoteMedia(order: ReservationOrder, mediaOverride?: string[]) {
  if (mediaOverride && mediaOverride.length > 0) {
    return mediaOverride;
  }

  const fallback = [
    "/Service-P/Electrician.avif",
    "/Service-P/technicien.avif",
    "/Service-P/icons/plomberie.svg",
  ];

  const media = (order.quote_images || []).filter(Boolean);
  if (media.length === 0) {
    return fallback;
  }

  return media;
}

export default function QuoteRequestCard({
  order,
  sendingOffer,
  rejecting,
  onSendOffer,
  onReject,
  forceUrgency,
  distanceLabel,
  mediaOverride,
  showBlockedThirdTile,
}: QuoteRequestCardProps) {
  const customerName = order.customer?.name || order.customer?.username || `Client #${order.customer_id}`;
  const urgency = forceUrgency ?? getUrgency(order);
  const media = quoteMedia(order, mediaOverride);
  const firstTwo = media.slice(0, 2);
  const remaining = media.length - firstTwo.length;

  return (
    <article className="rounded-[16px] border border-[#dce3f0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#11243f] text-sm font-extrabold text-white">
            {initialsFromName(customerName)}
          </div>
          <div>
            <p className="text-[28px] leading-none font-extrabold text-[#111827]">{customerName}</p>
            <p className="mt-1 text-sm font-medium text-[#64748b]">{`${order.address || "Adresse non renseignee"} (${distanceLabel || getDistanceLabel(order)})`}</p>
          </div>
        </div>

        <span
          className={[
            "rounded-full px-3 py-1 text-[11px] font-extrabold tracking-wide",
            urgency === "URGENT"
              ? "bg-[#dbeafe] text-[#1d4ed8]"
              : "bg-[#eef2ff] text-[#334155]",
          ].join(" ")}
        >
          {urgency}
        </span>
      </div>

      <div className="mt-4 rounded-2xl bg-[#f2f4f8] p-4">
        <p className="text-xs font-extrabold uppercase tracking-wide text-[#1d4ed8]">Description du probleme</p>
        <p className="mt-2 line-clamp-4 text-[17px] leading-relaxed text-[#374151]">
          &quot;{order.notes || "Aucune description detaillee transmise."}&quot;
        </p>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {firstTwo.map((src, index) => (
          <div key={`${order.id}-${index}`} className="h-28 overflow-hidden rounded-xl bg-[#f1f5f9]">
            <img src={src} alt="Illustration devis" className="h-full w-full object-cover" loading="lazy" />
          </div>
        ))}

        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#e5eaf3]">
          {showBlockedThirdTile ? (
            <Ban className="h-6 w-6 text-[#7a8fab]" />
          ) : remaining > 0 ? (
            <>
              <img src={media[2]} alt="Illustration devis" className="h-full w-full object-cover opacity-55" loading="lazy" />
              <span className="absolute text-lg font-extrabold text-[#2451cb]">+{remaining} photo{remaining > 1 ? "s" : ""}</span>
            </>
          ) : (
            <span className="text-xs font-bold text-[#7b8798]">Aucune photo</span>
          )}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSendOffer(order)}
            disabled={sendingOffer}
            className="inline-flex h-11 items-center rounded-xl bg-[#1d4ed8] px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(29,78,216,0.28)] transition-colors hover:bg-[#173ea8] disabled:cursor-not-allowed disabled:bg-[#7ea2f1]"
          >
            {sendingOffer ? "Envoi..." : "Envoyer une offre"}
          </button>

          <Link
            href={`/espace-artisan/messages?order=${order.id}`}
            className="inline-flex h-11 items-center rounded-xl bg-[#e5e9f2] px-5 text-sm font-bold text-[#1f2937] transition-colors hover:bg-[#dbe2ef]"
          >
            Discuter
          </Link>
        </div>

        <button
          type="button"
          onClick={() => onReject(order.id)}
          disabled={rejecting}
          className="text-sm font-bold text-[#dc2626] transition-colors hover:text-[#b91c1c] disabled:cursor-not-allowed disabled:text-[#f19999]"
        >
          {rejecting ? "Refus..." : "Refuser"}
        </button>
      </div>
    </article>
  );
}
