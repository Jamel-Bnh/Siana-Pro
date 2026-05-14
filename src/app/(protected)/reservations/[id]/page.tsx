"use client";

import Link from "next/link";
import { Suspense, useMemo, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  CreditCard,
  FileImage,
  FileText,
  MapPin,
  RotateCcw,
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
    rebookReservation,
  } = useReservationDetails(
    Number.isFinite(reservationId) ? reservationId : null,
  );

  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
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

      {feedbackMessage ? (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-[#111827] px-5 py-3 text-sm text-white shadow-xl">
          {feedbackMessage}
        </div>
      ) : null}

      <main className="mx-auto w-full max-w-360 px-7 py-8">
        <button
          type="button"
          onClick={() => router.push("/espace-client/reservations")}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#475467] hover:text-[#ff6b00]"
        >
          <ArrowLeft className="h-4 w-4" />
          Retour aux reservations
        </button>

        {loading ? (
          <div className="mt-6 h-90 rounded-2xl bg-[#e9eaee]" />
        ) : error || !reservation ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
            {error || "Reservation introuvable."}
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[2fr_1fr]">
            <section className="rounded-3xl border border-[#e4e7ec] bg-white p-6">
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-semibold text-[#101828]">
                  {isQuote ? "Demande de devis" : "Reservation"} #
                  {reservation.id}
                </h1>
                {locallyCanceled ? (
                  <span className="inline-flex items-center rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-700">
                    Annulée
                  </span>
                ) : null}
              </div>
              <p className="mt-2 text-sm text-[#667085]">
                {reservation.service_label || artisan?.specialty || "Service"}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#f8fafc] p-4">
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

                <div className="rounded-2xl bg-[#f8fafc] p-4">
                  <p className="text-xs font-medium text-[#667085]">
                    {isQuote ? "Budget / offre" : "Montant"}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-[#101828]">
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

                <div className="rounded-2xl bg-[#f8fafc] p-4">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-[#667085]">
                    <CalendarDays className="h-4 w-4" />
                    Date souhaitée
                  </p>
                  <p className="mt-2 text-sm text-[#344054]">
                    {formatDate(reservation.scheduled_at)}
                  </p>
                </div>

                <div className="rounded-2xl bg-[#f8fafc] p-4">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-[#667085]">
                    <MapPin className="h-4 w-4" />
                    Adresse
                  </p>
                  <p className="mt-2 text-sm text-[#344054]">
                    {reservation.address || "-"}
                  </p>
                </div>
              </div>

              {reservation.notes ? (
                <div className="mt-5 rounded-2xl border border-[#e4e7ec] p-4">
                  <p className="text-xs font-medium text-[#667085]">
                    {isQuote ? "Description du besoin" : "Notes"}
                  </p>
                  <p className="mt-2 text-sm text-[#344054]">
                    {reservation.notes}
                  </p>
                </div>
              ) : null}

              {reservation.quote_response ? (
                <div className="mt-5 rounded-2xl border border-[#d7e3ff] bg-[#f7faff] p-4">
                  <p className="text-xs font-medium text-[#4f67a0]">
                    Reponse de l&apos;artisan
                  </p>
                  <p className="mt-2 text-sm text-[#1f2a44]">
                    {reservation.quote_response}
                  </p>
                </div>
              ) : null}

              {reservation.quote_images.length > 0 ? (
                <div className="mt-5 rounded-2xl border border-[#e4e7ec] p-4">
                  <p className="inline-flex items-center gap-2 text-xs font-medium text-[#667085]">
                    <FileImage className="h-4 w-4" />
                    Photos envoyees
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3">
                    {reservation.quote_images.map((image) => (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        key={image}
                        src={image}
                        alt="Photo du devis"
                        className="h-28 w-full rounded-2xl object-cover"
                      />
                    ))}
                  </div>
                </div>
              ) : null}
            </section>

            <aside className="space-y-4 rounded-3xl border border-[#e4e7ec] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#101828]">Actions</h2>

              <button
                type="button"
                disabled={busy || locallyCanceled}
                onClick={() => {
                  void cancelReservation()
                    .then(() => {
                      setOptimisticCanceled(true);
                      setFeedbackMessage("Demande annulee.");
                    })
                    .catch((cancelError) => {
                      setFeedbackMessage(
                        cancelError instanceof Error
                          ? cancelError.message
                          : "Annulation impossible.",
                      );
                    });
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#fda29b] text-sm font-semibold text-[#d92d20] hover:bg-[#fff5f5] disabled:opacity-60"
              >
                <XCircle className="h-4 w-4" />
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
                    .then(() =>
                      setFeedbackMessage("Redirection vers Konnect..."),
                    )
                    .catch((payError) => {
                      setFeedbackMessage(
                        payError instanceof Error
                          ? payError.message
                          : "Paiement impossible.",
                      );
                    });
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl bg-[#ff6b00] text-sm font-semibold text-white hover:bg-[#e86000] disabled:opacity-60"
              >
                <CreditCard className="h-4 w-4" />
                {isPaid
                  ? "Deja paye"
                  : isQuote
                    ? "Payer le devis"
                    : "Payer avec Konnect"}
              </button>

              {invoice ? (
                <div className="rounded-2xl border border-[#d0d5dd] p-4 text-sm text-[#475467]">
                  <p className="font-semibold text-[#1f2a44]">Facture</p>
                  <p className="mt-1">N° {invoice.invoice_number}</p>
                  <p className="mt-1">
                    Emise le {formatDate(invoice.issued_at)}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-2 text-[#344054]">
                    <FileText className="h-4 w-4" />
                    Montant {invoice.amount} TND
                  </p>
                </div>
              ) : null}

              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  void rebookReservation()
                    .then(() =>
                      setFeedbackMessage("Nouvelle reservation creee."),
                    )
                    .catch((rebookError) => {
                      setFeedbackMessage(
                        rebookError instanceof Error
                          ? rebookError.message
                          : "Action impossible.",
                      );
                    });
                }}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-2xl border border-[#ff6b00] text-sm font-semibold text-[#ff6b00] hover:bg-[#fff3ea] disabled:opacity-60"
              >
                <RotateCcw className="h-4 w-4" />
                Reserver a nouveau
              </button>

              <Link
                href="/espace-client/reservations"
                className="inline-flex h-11 w-full items-center justify-center rounded-2xl border border-[#d0d5dd] text-sm font-medium text-[#475467] hover:bg-[#f8fafc]"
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
