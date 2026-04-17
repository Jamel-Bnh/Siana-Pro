"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Ban } from "lucide-react";

import type { ReservationOrder } from "@/types/orders";
import type { QuoteOfferInput } from "../hooks/devis";

type QuoteRequestCardProps = {
  order: ReservationOrder;
  sendingOffer: boolean;
  rejecting: boolean;
  onSendOffer: (order: ReservationOrder, offer: QuoteOfferInput) => void;
  onReject: (orderId: number, reason?: string) => void;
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

function quoteMedia(order: ReservationOrder) {
  const media = (order.quote_images || []).filter(Boolean);
  return media;
}

export default function QuoteRequestCard({
  order,
  sendingOffer,
  rejecting,
  onSendOffer,
  onReject,
}: QuoteRequestCardProps) {
  const [offerFormOpen, setOfferFormOpen] = useState(false);
  const [rejectFormOpen, setRejectFormOpen] = useState(false);

  const defaultOfferPrice = useMemo(
    () =>
      Math.round(
        order.total_price > 0
          ? order.total_price
          : order.requested_budget > 0
            ? order.requested_budget
            : 120,
      ),
    [order.requested_budget, order.total_price],
  );
  const [offerPrice, setOfferPrice] = useState(String(defaultOfferPrice));
  const [offerMessage, setOfferMessage] = useState(
    order.quote_response?.trim() ||
      "Je peux intervenir rapidement et vous proposer une solution adaptee.",
  );
  const [rejectMessage, setRejectMessage] = useState(
    "Demande refusee pour le moment. Merci pour votre confiance.",
  );

  const customerName = order.customer?.name || order.customer?.username || `Client #${order.customer_id}`;
  const urgency = getUrgency(order);
  const media = quoteMedia(order);
  const firstTwo = media.slice(0, 2);
  const remaining = media.length - firstTwo.length;
  const isQuoteClosed =
    order.quote_status === "rejected" || order.status === "cancelled" || order.status === "completed";

  const toggleOfferForm = () => {
    if (isQuoteClosed) {
      return;
    }

    setOfferFormOpen((previous) => {
      const next = !previous;
      if (next) {
        setRejectFormOpen(false);
      }
      return next;
    });
  };

  const toggleRejectForm = () => {
    if (isQuoteClosed) {
      return;
    }

    setRejectFormOpen((previous) => {
      const next = !previous;
      if (next) {
        setOfferFormOpen(false);
      }
      return next;
    });
  };

  const handleSendOffer = () => {
    const parsedPrice = Number.parseFloat(offerPrice);

    if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      return;
    }

    onSendOffer(order, {
      price: parsedPrice,
      message: offerMessage.trim() || "Proposition envoyee.",
      scheduledAt:
        order.scheduled_at && order.scheduled_at > 0
          ? order.scheduled_at
          : Math.floor(Date.now() / 1000) + 86400,
    });
  };

  return (
    <article className="rounded-2xl border border-[#dce3f0] bg-white p-5 shadow-[0_1px_2px_rgba(16,24,40,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#11243f] text-sm font-extrabold text-white">
            {initialsFromName(customerName)}
          </div>
          <div>
            <p className="text-[28px] leading-none font-extrabold text-[#111827]">{customerName}</p>
            <p className="mt-1 text-sm font-medium text-[#64748b]">{order.address || "Adresse non renseignee"}</p>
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
        {Array.from({ length: 2 }).map((_, index) => {
          const src = firstTwo[index];

          if (!src) {
            return (
              <div
                key={`${order.id}-${index}`}
                className="flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#e9edf5] text-xs font-semibold text-[#7b8798]"
              >
                Aucune photo
              </div>
            );
          }

          return (
            <div key={`${order.id}-${index}`} className="h-28 overflow-hidden rounded-xl bg-[#f1f5f9]">
              <img src={src} alt="Illustration devis" className="h-full w-full object-cover" loading="lazy" />
            </div>
          );
        })}

        <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-[#e5eaf3]">
          {order.quote_status === "rejected" ? (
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
            onClick={toggleOfferForm}
            disabled={sendingOffer || isQuoteClosed}
            className="inline-flex h-11 items-center rounded-xl bg-[#1d4ed8] px-5 text-sm font-bold text-white shadow-[0_8px_20px_rgba(29,78,216,0.28)] transition-colors hover:bg-[#173ea8] disabled:cursor-not-allowed disabled:bg-[#7ea2f1]"
          >
            {isQuoteClosed
              ? "Devis clos"
              : sendingOffer
                ? "Envoi..."
                : offerFormOpen
                  ? "Masquer l'offre"
                  : "Envoyer une offre"}
          </button>

          <Link
            href={`/espace-artisan/messages?order=${order.id}`}
            className="inline-flex h-11 items-center rounded-xl bg-[#e5e9f2] px-5 text-sm font-bold text-[#1f2937] transition-colors hover:bg-[#dbe2ef]"
          >
            Discuter
          </Link>
        </div>

        {isQuoteClosed ? (
          <span className="text-xs font-bold uppercase tracking-wide text-[#b91c1c]">
            {order.quote_status === "rejected" ? "Devis refuse" : "Devis clos"}
          </span>
        ) : (
          <button
            type="button"
            onClick={toggleRejectForm}
            disabled={rejecting}
            className="text-sm font-bold text-[#dc2626] transition-colors hover:text-[#b91c1c] disabled:cursor-not-allowed disabled:text-[#f19999]"
          >
            {rejecting ? "Refus..." : rejectFormOpen ? "Annuler" : "Refuser"}
          </button>
        )}
      </div>

      {offerFormOpen && !isQuoteClosed ? (
        <div className="mt-4 rounded-xl border border-[#dbe4f3] bg-[#f7f9fd] p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-[#1d4ed8]">Reponse artisan</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <input
              type="number"
              min={1}
              value={offerPrice}
              onChange={(event) => setOfferPrice(event.target.value)}
              className="h-10 min-w-30 rounded-lg border border-[#cdd7e8] bg-white px-3 text-sm font-semibold text-[#1f2937] outline-none focus:border-[#1d4ed8]"
            />
            <span className="inline-flex h-10 items-center text-sm font-semibold text-[#64748b]">TND</span>
          </div>
          <textarea
            value={offerMessage}
            onChange={(event) => setOfferMessage(event.target.value)}
            rows={2}
            className="mt-2 w-full rounded-lg border border-[#cdd7e8] bg-white px-3 py-2 text-sm text-[#1f2937] outline-none focus:border-[#1d4ed8]"
          />
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={handleSendOffer}
              disabled={sendingOffer}
              className="inline-flex h-9 items-center rounded-lg bg-[#1d4ed8] px-4 text-xs font-bold text-white hover:bg-[#173ea8] disabled:opacity-70"
            >
              Confirmer l&apos;offre
            </button>
          </div>
        </div>
      ) : null}

      {rejectFormOpen && !isQuoteClosed ? (
        <div className="mt-3 rounded-xl border border-[#f1d0d0] bg-[#fff5f5] p-3">
          <p className="text-xs font-bold uppercase tracking-wide text-[#b91c1c]">Motif du refus</p>
          <textarea
            value={rejectMessage}
            onChange={(event) => setRejectMessage(event.target.value)}
            rows={2}
            className="mt-2 w-full rounded-lg border border-[#e7baba] bg-white px-3 py-2 text-sm text-[#1f2937] outline-none focus:border-[#dc2626]"
          />
          <div className="mt-2 flex justify-end">
            <button
              type="button"
              onClick={() => onReject(order.id, rejectMessage)}
              disabled={rejecting}
              className="inline-flex h-9 items-center rounded-lg bg-[#dc2626] px-4 text-xs font-bold text-white hover:bg-[#b91c1c] disabled:opacity-70"
            >
              Confirmer le refus
            </button>
          </div>
        </div>
      ) : null}
    </article>
  );
}
