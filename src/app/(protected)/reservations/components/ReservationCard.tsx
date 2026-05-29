import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CircleCheck,
  CreditCard,
  FileText,
  MapPin,
  MessageSquareText,
  PenSquare,
  RotateCcw,
  Star,
  Trash2,
  UserCircle2,
} from "lucide-react";

import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";
import type { PublicArtisan } from "@/types/public-services";
import type { ReservationOrder } from "../hooks/useReservations";

interface ReservationCardProps {
  reservation: ReservationOrder;
  artisan: PublicArtisan | null;
  busy: boolean;
  onCancel: (orderId: number) => void;
  onOpenEdit: (reservation: ReservationOrder) => void;
  onPay: (orderId: number) => void;
  onRebook: (orderId: number) => void;
  onInvoice: (orderId: number) => void;
}

function capitalize(value: string) {
  if (!value) {
    return value;
  }

  return value.charAt(0).toUpperCase() + value.slice(1);
}

function formatDateLabel(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "Flexible";
  }

  return new Date(unixTimestamp * 1000).toLocaleString("fr-TN", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

function formatRelative(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "Recemment";
  }

  const now = Date.now();
  const value = unixTimestamp * 1000;
  const diff = Math.max(0, now - value);

  const minutes = Math.floor(diff / 60000);
  if (minutes < 60) {
    return `Il y a ${minutes || 1} minute${minutes > 1 ? "s" : ""}`;
  }

  const hours = Math.floor(minutes / 60);
  if (hours < 24) {
    return `Il y a ${hours} heure${hours > 1 ? "s" : ""}`;
  }

  const days = Math.floor(hours / 24);
  return `Il y a ${days} jour${days > 1 ? "s" : ""}`;
}

function statusMeta(reservation: ReservationOrder) {
  if (reservation.flow_type === "quote") {
    switch (reservation.quote_status) {
      case "offered":
        return {
          label: "Offre recue",
          badge: "bg-[#eff6ff] text-[#2563eb]",
        };
      case "accepted":
        return {
          label: "Devis accepte",
          badge: "bg-[#dcfce7] text-[#16a34a]",
        };
      case "rejected":
        return {
          label: "Devis refuse",
          badge: "bg-[#fef2f2] text-[#ef4444]",
        };
      default:
        return {
          label: "Devis en attente",
          badge: "bg-[#fff7ed] text-[#f97316]",
        };
    }
  }

  switch (reservation.status) {
    case "pending":
      return {
        label: "En attente",
        badge: "bg-[#fff1e7] text-[#f97316]",
      };
    case "confirmed":
    case "in_progress":
      return {
        label: "Confirme",
        badge: "bg-[#dcfce7] text-[#16a34a]",
      };
    case "completed":
      return {
        label: "Termine",
        badge: "bg-[#f3f4f6] text-[#6b7280]",
      };
    default:
      return {
        label: "Annule",
        badge: "bg-[#fef2f2] text-[#ef4444]",
      };
  }
}

function serviceTitle(order: ReservationOrder, artisan: PublicArtisan | null) {
  if (order.service_label?.trim()) {
    return order.service_label.trim();
  }

  const specialty = artisan?.specialty?.trim();
  if (specialty) {
    return specialty;
  }

  return `Service #${order.id}`;
}

export default function ReservationCard({
  reservation,
  artisan,
  busy,
  onCancel,
  onOpenEdit,
  onPay,
  onRebook,
  onInvoice,
}: ReservationCardProps) {
  const meta = statusMeta(reservation);
  const displayName =
    artisan?.name ||
    reservation.partner?.name ||
    reservation.partner?.username ||
    "En attente d'attribution";
  const rating = Number(artisan?.rating ?? 0);
  const reviews = Number(artisan?.reviews ?? 0);
  const image =
    artisan?.cover_image || getStaticAssetUrl("/Service-P/technicien.avif");
  const avatar = artisan?.avatar || reservation.partner?.avatar;
  const title = serviceTitle(reservation, artisan);
  const isQuote = reservation.flow_type === "quote";
  const isCompleted = reservation.status === "completed";
  const isCancelled = reservation.status === "cancelled";
  const isPaid = reservation.payment_status === "paid";
  const quoteOffered = reservation.quote_status === "offered";
  const quoteAccepted = reservation.quote_status === "accepted";
  const showAmount = reservation.total_price > 0 || reservation.requested_budget > 0;
  const budgetLabel =
    reservation.total_price > 0
      ? `${reservation.total_price.toFixed(0)} TND`
      : `${reservation.requested_budget.toFixed(0)} TND`;

  return (
    <article className="overflow-hidden rounded-3xl border border-[#e4e7ec] bg-white shadow-[0_8px_28px_rgba(16,24,40,0.07)]">
      <div className={`relative h-46 overflow-hidden ${isCompleted ? "grayscale" : ""}`}>
        <Image src={image} alt={title} fill className="object-cover" />
        <div className="absolute inset-0 bg-linear-to-t from-black/58 to-transparent" />

        <div className="absolute right-3 top-3">
          <span className={`inline-flex h-7 items-center rounded-full px-3 text-xs font-semibold ${meta.badge}`}>
            {meta.label}
          </span>
        </div>

        <div className="absolute inset-x-4 bottom-4 text-white">
          <h3 className="text-2xl leading-tight font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-white/90">{formatRelative(reservation.created_at)}</p>
        </div>
      </div>

      <div className="space-y-4 p-5">
        {artisan || reservation.partner ? (
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#f2f4f7]">
              {avatar ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={avatar} alt={displayName} className="h-full w-full object-cover" />
              ) : (
                <UserCircle2 className="h-6 w-6 text-[#94a3b8]" />
              )}
            </span>

            <div className="min-w-0">
              <p className="truncate text-lg font-medium text-[#1f2a44]">{displayName}</p>
              <p className="mt-0.5 inline-flex items-center gap-1 text-sm text-[#667085]">
                <Star className="h-3.5 w-3.5 text-[#f59e0b]" />
                {rating > 0 ? rating.toFixed(1) : "-"} ({reviews} avis)
              </p>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl bg-[#f8fafc] p-3">
            <p className="text-base font-medium text-[#1f2a44]">En attente d&apos;attribution</p>
            <p className="mt-1 text-sm text-[#667085]">Nous recherchons un artisan qualifie...</p>
          </div>
        )}

        <p className="inline-flex items-center gap-2 text-base text-[#475467]">
          <CalendarDays className="h-4 w-4 text-[#98a2b3]" />
          {capitalize(formatDateLabel(reservation.scheduled_at))}
        </p>

        <p className="inline-flex items-center gap-2 text-base text-[#475467]">
          <MapPin className="h-4 w-4 text-[#98a2b3]" />
          {reservation.address || artisan?.location || "Adresse non renseignee"}
        </p>

        {showAmount ? (
          <p className="inline-flex items-center gap-2 text-base text-[#475467]">
            <CreditCard className="h-4 w-4 text-[#98a2b3]" />
            {isQuote && !quoteAccepted && !isPaid ? "Budget / offre" : "Montant"}: {budgetLabel}
          </p>
        ) : null}

        {isQuote && reservation.quote_images.length > 0 ? (
          <p className="inline-flex items-center gap-2 text-sm text-[#667085]">
            <FileText className="h-4 w-4 text-[#98a2b3]" />
            {reservation.quote_images.length} image(s) jointe(s)
          </p>
        ) : null}

        {reservation.quote_response ? (
          <div className="rounded-2xl bg-[#f8fafc] p-3 text-sm text-[#475467]">
            <p className="font-semibold text-[#1f2a44]">Reponse artisan</p>
            <p className="mt-1 line-clamp-3">{reservation.quote_response}</p>
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2 pt-1">
          {isQuote ? (
            <>
              <Link
                href={`/reservations/${reservation.id}`}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-2xl border border-[#d0d5dd] text-base font-medium text-[#344054] hover:bg-[#f8fafc]"
              >
                Voir le devis
              </Link>

              {quoteOffered && !isPaid ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onPay(reservation.id)}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-2xl bg-[#ff6b00] text-base font-semibold text-white hover:bg-[#e86000] disabled:opacity-60"
                >
                  Payer avec Konnect
                </button>
              ) : isPaid ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onInvoice(reservation.id)}
                  className="inline-flex h-10 flex-1 items-center justify-center rounded-2xl bg-[#1d4ed8] text-base font-semibold text-white hover:bg-[#163fb3] disabled:opacity-60"
                >
                  Facture
                </button>
              ) : null}

              {(reservation.quote_status === "requested" || reservation.quote_status === "offered") && !isCancelled ? (
                <>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onOpenEdit(reservation)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
                  >
                    <PenSquare className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onCancel(reservation.id)}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#fda29b] text-[#f04438] hover:bg-[#fff5f5] disabled:opacity-60"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </>
              ) : null}
            </>
          ) : isCompleted ? (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  if (isPaid) {
                    onInvoice(reservation.id);
                    return;
                  }

                  onPay(reservation.id);
                }}
                className="h-10 flex-1 rounded-2xl border border-[#d0d5dd] text-base font-medium text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
              >
                {isPaid ? "Facture" : "Payer avec Konnect"}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => onRebook(reservation.id)}
                className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-2xl bg-[#fff3ea] text-base font-semibold text-[#ff6b00] hover:bg-[#ffe8d6] disabled:opacity-60"
              >
                <RotateCcw className="h-4 w-4" />
                Recommander
              </button>
            </>
          ) : isCancelled ? (
            <button
              type="button"
              disabled
              className="h-10 flex-1 rounded-2xl border border-[#e4e7ec] text-base font-medium text-[#98a2b3]"
            >
              Reservation annulee
            </button>
          ) : reservation.status === "pending" ? (
            <>
              <Link
                href={`/reservations/${reservation.id}`}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-2xl border border-[#d0d5dd] text-base font-medium text-[#344054] hover:bg-[#f8fafc]"
              >
                Details
              </Link>
              <button
                type="button"
                disabled={busy}
                onClick={() => onOpenEdit(reservation)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
              >
                <MessageSquareText className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => onCancel(reservation.id)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-[#fda29b] text-[#f04438] hover:bg-[#fff5f5] disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href={`/reservations/${reservation.id}`}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-2xl bg-[#ff6b00] text-base font-semibold text-white hover:bg-[#e86000]"
              >
                Suivre la reservation
              </Link>
              <p className="inline-flex items-center gap-2 text-sm text-[#12b76a]">
                <CircleCheck className="h-4 w-4" />
                {isPaid ? "Paiement confirme" : "En cours"}
              </p>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
