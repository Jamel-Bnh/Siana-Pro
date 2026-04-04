import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  CircleCheck,
  CreditCard,
  Ellipsis,
  MapPin,
  MessageSquareText,
  PenSquare,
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
    return "Récemment";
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

function statusMeta(status: ReservationOrder["status"]) {
  switch (status) {
    case "pending":
      return {
        label: "En attente",
        badge: "bg-[#fff1e7] text-[#f97316]",
      };
    case "confirmed":
    case "in_progress":
      return {
        label: "Confirmé",
        badge: "bg-[#dcfce7] text-[#16a34a]",
      };
    case "completed":
      return {
        label: "Terminé",
        badge: "bg-[#f3f4f6] text-[#6b7280]",
      };
    default:
      return {
        label: "Annulé",
        badge: "bg-[#fef2f2] text-[#ef4444]",
      };
  }
}

function serviceTitle(order: ReservationOrder, artisan: PublicArtisan | null) {
  const specialty = artisan?.specialty?.trim();
  if (specialty) {
    return `${specialty} - Intervention`;
  }

  const first = order.notes?.trim().split(".")[0];
  if (first) {
    return capitalize(first.length > 36 ? `${first.slice(0, 36)}...` : first);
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
  const meta = statusMeta(reservation.status);
  const displayName = artisan?.name || reservation.partner?.username || "En attente d'attribution";
  const rating = Number(artisan?.rating ?? 0);
  const reviews = Number(artisan?.reviews ?? 0);
  const image = artisan?.cover_image || getStaticAssetUrl("/Service-P/technicien.avif");
  const avatar = artisan?.avatar;
  const title = serviceTitle(reservation, artisan);
  const isCompleted = reservation.status === "completed";
  const isCancelled = reservation.status === "cancelled";
  const isPaid = reservation.payment_status === "paid";

  return (
    <article className="overflow-hidden rounded-2xl border border-[#e4e7ec] bg-white shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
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
        {artisan ? (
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
          <div className="rounded-xl bg-[#f8fafc] p-3">
            <p className="text-base font-medium text-[#1f2a44]">En attente d&apos;attribution</p>
            <p className="mt-1 text-sm text-[#667085]">Nous recherchons un artisan qualifié...</p>
          </div>
        )}

        <p className="inline-flex items-center gap-2 text-base text-[#475467]">
          <CalendarDays className="h-4 w-4 text-[#98a2b3]" />
          {capitalize(formatDateLabel(reservation.scheduled_at))}
        </p>

        <p className="inline-flex items-center gap-2 text-base text-[#475467]">
          <MapPin className="h-4 w-4 text-[#98a2b3]" />
          {reservation.address || artisan?.location || "Adresse non renseignée"}
        </p>

        {isCompleted ? (
          <>
            <p className="inline-flex items-center gap-2 text-base text-[#12b76a]">
              <CircleCheck className="h-4 w-4" />
              Service complété
            </p>
            <p className="inline-flex items-center gap-2 text-base text-[#667085]">
              <CreditCard className="h-4 w-4" />
              {reservation.total_price.toFixed(0)} TND - {isPaid ? "Payé" : "Non payé"}
            </p>
          </>
        ) : null}

        <div className="flex items-center gap-2 pt-1">
          {isCompleted ? (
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
                className="h-10 flex-1 rounded-xl border border-[#d0d5dd] text-base font-medium text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
              >
                {isPaid ? "Facture" : "Payer"}
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => onRebook(reservation.id)}
                className="h-10 flex-1 rounded-xl bg-[#fff3ea] text-base font-semibold text-[#ff6b00] hover:bg-[#ffe8d6] disabled:opacity-60"
              >
                Réserver à nouveau
              </button>
            </>
          ) : isCancelled ? (
            <button
              type="button"
              disabled
              className="h-10 flex-1 rounded-xl border border-[#e4e7ec] text-base font-medium text-[#98a2b3]"
            >
              Réservation annulée
            </button>
          ) : reservation.status === "pending" && !artisan ? (
            <>
              <button
                type="button"
                disabled={busy}
                onClick={() => onOpenEdit(reservation)}
                className="h-10 flex-1 rounded-xl border border-[#d0d5dd] text-base font-medium text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
              >
                Modifier
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => onCancel(reservation.id)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#fda29b] text-[#f04438] hover:bg-[#fff5f5] disabled:opacity-60"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </>
          ) : reservation.status === "pending" ? (
            <>
              <Link
                href={`/reservations/${reservation.id}`}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-xl border border-[#d0d5dd] text-base font-medium text-[#344054] hover:bg-[#f8fafc]"
              >
                Détails
              </Link>
              <button
                type="button"
                disabled={busy}
                onClick={() => onOpenEdit(reservation)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
              >
                <MessageSquareText className="h-4 w-4" />
              </button>
            </>
          ) : (
            <>
              <Link
                href={`/reservations/${reservation.id}`}
                className="inline-flex h-10 flex-1 items-center justify-center rounded-xl bg-[#ff6b00] text-base font-semibold text-white hover:bg-[#e86000]"
              >
                Voir le devis
              </Link>
              <button
                type="button"
                disabled={busy}
                onClick={() => onOpenEdit(reservation)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
              >
                <PenSquare className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => onCancel(reservation.id)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#d0d5dd] text-[#475467] hover:bg-[#f8fafc] disabled:opacity-60"
              >
                <Ellipsis className="h-4 w-4" />
              </button>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
