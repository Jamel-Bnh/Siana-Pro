"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ArrowLeft,
  CalendarDays,
  CreditCard,
  FileImage,
  FileText,
  MapPin,
  UserCircle2,
  XCircle,
} from "lucide-react";

import ReservationsNavbar from "../components/ReservationsNavbar";
import ReservationsFooter from "../components/ReservationsFooter";
import { useReservationDetails } from "../hooks/useReservationDetails";

function formatDate(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "-";
  }

  return new Date(unixTimestamp * 1000).toLocaleString("fr-TN", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ReservationDetailsInner() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const reservationId = Number(params?.id || 0);

  const {
    reservation,
    artisan,
    invoice,
    loading,
    error,
    busy,
    cancelReservation,
    payReservation,
  } = useReservationDetails(
    Number.isFinite(reservationId) ? reservationId : null,
  );

  // Remove feedbackMessage state, use toast instead
  const [optimisticCanceled, setOptimisticCanceled] = useState(false);

  const locallyCanceled = useMemo(() => {
    if (optimisticCanceled) return true;
    if (!reservation || typeof reservation !== "object") return false;
    return (
      // non-standard fields we may receive from backend
      "cancelled_at" in reservation ||
      "is_cancelled" in reservation ||
      "canceled" in reservation ||
      reservation.status === "cancelled"
    );
  }, [optimisticCanceled, reservation]);

  const isPaid = useMemo(
    () => reservation?.payment_status === "paid",
    [reservation?.payment_status],
  );
  const isQuote = reservation?.flow_type === "quote";
  const canPayQuote = reservation?.quote_status === "offered" && !isPaid;

  return (
    <div className="min-h-screen bg-[#f4f4f5]">
      <ReservationsNavbar profile={null} />

      <main className="mx-auto w-full max-w-360 px-3 py-4 sm:px-6 sm:py-6 lg:px-7 lg:py-8">
        <button
          type="button"
          onClick={() => router.push("/espace-client/reservations")}
          className="inline-flex items-center gap-2 text-xs font-medium text-[#475467] hover:text-[#ff6b00] sm:text-sm"
        >
          <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          Retour aux reservations
        </button>

        {loading ? (
          <div className="mt-4 h-80 rounded-lg bg-[#e9eaee] sm:mt-6 sm:h-90 sm:rounded-2xl" />
        ) : error || !reservation ? (
          <div className="mt-4 rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-700 sm:mt-6 sm:rounded-2xl sm:p-6 sm:text-sm">
            {error || "Reservation introuvable."}
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-4 lg:gap-6 lg:grid-cols-[2fr_1fr]">
            <section className="rounded-lg border border-[#e4e7ec] bg-white p-3 sm:rounded-3xl sm:p-6">
              <div className="flex items-center gap-3">
                <h1 className="text-lg font-semibold text-[#101828] sm:text-2xl lg:text-3xl">
                  {isQuote ? "Demande de devis" : "Reservation"} #
                  {reservation.id}
                </h1>
                {locallyCanceled ? (
                  <span className="inline-flex items-center rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 sm:px-3 sm:py-1 sm:text-sm">
                    Annulée
                  </span>
                ) : null}
              </div>
              <p className="mt-1 text-xs text-[#667085] sm:mt-2 sm:text-sm">
                {reservation.service_label || artisan?.specialty || "Service"}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-2 sm:mt-6 sm:gap-3 md:grid-cols-2 lg:gap-5">
                <div className="rounded-lg bg-[#f8fafc] p-2.5 sm:rounded-2xl sm:p-4">
                  <p className="text-xs font-medium text-[#667085]">Artisan</p>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-[#eef2f7]">
                      {artisan?.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={artisan.avatar}
                          alt={artisan.name || "Artisan"}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <UserCircle2 className="h-6 w-6 text-[#98a2b3]" />
                      )}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#1f2a44]">
                        {artisan?.name ||
                          reservation.partner?.name ||
                          reservation.partner?.username ||
                          "Non attribue"}
                      </p>
                      <p className="text-xs text-[#667085]">
                        {artisan?.specialty ||
                          reservation.service_label ||
                          "Service"}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-lg bg-[#f8fafc] p-2.5 sm:rounded-2xl sm:p-4">
                  <p className="text-xs font-medium text-[#667085]">
                    {isQuote ? "Budget / offre" : "Montant"}
                  </p>
                  <p className="mt-1 text-xl font-semibold text-[#101828] sm:mt-2 sm:text-2xl">
                    {(
                      reservation.total_price ||
                      reservation.requested_budget ||
                      0
                    ).toFixed(0)}{" "}
                    TND
                  </p>
                  <p className="mt-1 text-xs text-[#667085]">
                    Paiement: {reservation.payment_status}
                  </p>
                </div>

                <div className="rounded-lg bg-[#f8fafc] p-2.5 sm:rounded-2xl sm:p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#667085] sm:gap-2">
                    <CalendarDays className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    Date souhaitée
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#344054] sm:mt-2 sm:text-sm">
                    {formatDate(reservation.scheduled_at)}
                  </p>
                </div>

                <div className="rounded-lg bg-[#f8fafc] p-2.5 sm:rounded-2xl sm:p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#667085] sm:gap-2">
                    <MapPin className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    Adresse
                  </p>
                  <p className="mt-1 line-clamp-2 text-xs text-[#344054] sm:mt-2 sm:text-sm">
                    {reservation.address || "-"}
                  </p>
                </div>
              </div>

              {reservation.notes ? (
                <div className="mt-3 rounded-lg border border-[#e4e7ec] p-2.5 sm:mt-5 sm:rounded-2xl sm:p-4">
                  <p className="text-xs font-medium text-[#667085]">
                    {isQuote ? "Description du besoin" : "Notes"}
                  </p>
                  <p className="mt-1 text-xs text-[#344054] sm:mt-2 sm:text-sm">
                    {reservation.notes}
                  </p>
                </div>
              ) : null}

              {reservation.quote_response ? (
                <div className="mt-3 rounded-lg border border-[#d7e3ff] bg-[#f7faff] p-2.5 sm:mt-5 sm:rounded-2xl sm:p-4">
                  <p className="text-xs font-medium text-[#4f67a0]">
                    Reponse de l&apos;artisan
                  </p>
                  <p className="mt-1 text-xs text-[#1f2a44] sm:mt-2 sm:text-sm">
                    {reservation.quote_response}
                  </p>
                </div>
              ) : null}

              {reservation.quote_images.length > 0 ? (
                <div className="mt-3 rounded-lg border border-[#e4e7ec] p-2.5 sm:mt-5 sm:rounded-2xl sm:p-4">
                  <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#667085] sm:gap-2">
                    <FileImage className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    Photos envoyees
                  </p>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:mt-3 sm:gap-3 md:grid-cols-3">
                    {reservation.quote_images.map((image) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={image}
                        src={image}
                        alt="Photo du devis"
                        className="h-20 w-full rounded-lg object-cover sm:h-28 sm:rounded-2xl"
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </section>

            <aside className="space-y-2 rounded-lg border border-[#e4e7ec] bg-white p-2.5 sm:space-y-4 sm:rounded-3xl sm:p-6">
              <h2 className="text-sm font-semibold text-[#101828] sm:text-lg">
                Actions
              </h2>

              <button
                type="button"
                disabled={busy || locallyCanceled}
                onClick={() => {
                  void cancelReservation()
                    .then(() => {
                      setOptimisticCanceled(true);
                      toast.success("Demande annulee.");
                    })
                    .catch((cancelError) => {
                      toast.error(
                        cancelError instanceof Error
                          ? cancelError.message
                          : "Annulation impossible.",
                      );
                    });
                }}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-[#fda29b] text-xs font-semibold text-[#d92d20] hover:bg-[#fff5f5] disabled:opacity-60 sm:h-11 sm:gap-2 sm:rounded-2xl sm:text-sm"
              >
                <XCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {locallyCanceled ? "Annulée" : "Annuler"}
              </button>

              <button
                type="button"
                disabled={
                  busy ||
                  isPaid ||
                  (isQuote ? !canPayQuote : false) ||
                  locallyCanceled
                }
                onClick={() => {
                  void payReservation()
                    .then(() => {
                      toast.success("Redirection vers Konnect...");
                    })
                    .catch((payError) => {
                      toast.error(
                        payError instanceof Error
                          ? payError.message
                          : "Paiement impossible.",
                      );
                    });
                }}
                className="inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg bg-[#ff6b00] text-xs font-semibold text-white hover:bg-[#e86000] disabled:opacity-60 sm:h-11 sm:gap-2 sm:rounded-2xl sm:text-sm"
              >
                <CreditCard className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {isPaid
                  ? "Deja paye"
                  : isQuote
                    ? "Payer le devis"
                    : "Payer avec Konnect"}
              </button>

              {invoice ? (
                <div className="rounded-lg border border-[#d0d5dd] p-2.5 text-xs text-[#475467] sm:rounded-2xl sm:p-4 sm:text-sm">
                  <p className="font-semibold text-[#1f2a44]">Facture</p>
                  <p className="mt-1">N° {invoice.invoice_number}</p>
                  <p className="mt-1 truncate">
                    Emise le {formatDate(invoice.issued_at)}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-[#344054] sm:gap-2">
                    <FileText className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                    <span className="truncate">
                      Montant {invoice.amount} TND
                    </span>
                  </p>
                </div>
              ) : null}

              <Link
                href="/espace-client/reservations"
                className="inline-flex h-9 w-full items-center justify-center rounded-lg border border-[#d0d5dd] text-xs font-medium text-[#475467] hover:bg-[#f8fafc] sm:h-11 sm:rounded-2xl sm:text-sm"
              >
                Retour a la liste
              </Link>
            </aside>
          </div>
        )}
      </main>

      <ReservationsFooter />
    </div>
  );
}

export default function ReservationDetailsPage() {
  return (
    <Suspense>
      <ReservationDetailsInner />
    </Suspense>
  );
}
