"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

import NewServiceCard from "@/app/(protected)/reservations/components/NewServiceCard";
import ReservationCard from "@/app/(protected)/reservations/components/ReservationCard";
import ReservationEditModal from "@/app/(protected)/reservations/components/ReservationEditModal";
import {
  useReservations,
  type ReservationOrder,
  type ReservationTab,
} from "@/app/(protected)/reservations/hooks/useReservations";

const TAB_ITEMS: Array<{ key: ReservationTab; label: string }> = [
  { key: "all", label: "Toutes" },
  { key: "pending", label: "En attente" },
  { key: "confirmed", label: "Confirmees" },
  { key: "completed", label: "Terminees" },
  { key: "cancelled", label: "Annulees" },
];

export default function ReservationsPageContent() {
  const {
    artisanByPartnerId,
    visibleOrders,
    activeTab,
    setActiveTab,
    searchValue,
    setSearchValue,
    stats,
    loading,
    error,
    busyOrderId,
    updateReservation,
    cancelReservation,
    payReservation,
    refreshKonnectPaymentStatus,
    rebookReservation,
    getInvoice,
  } = useReservations();

  const searchParams = useSearchParams();
  const [searchInput, setSearchInput] = useState(searchValue);
  const [editingReservation, setEditingReservation] =
    useState<ReservationOrder | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const paymentStatus = searchParams.get("payment");
  const paymentOrderId = Number(searchParams.get("order_id") || 0);

  useEffect(() => {
    setSearchInput(searchValue);
  }, [searchValue]);

  useEffect(() => {
    if (!feedbackMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => setFeedbackMessage(null), 3200);
    return () => window.clearTimeout(timeoutId);
  }, [feedbackMessage]);

  useEffect(() => {
    if (!paymentStatus) {
      return;
    }

    if (paymentStatus === "success") {
      setFeedbackMessage("Paiement Konnect confirme.");
    } else if (paymentStatus === "failed") {
      setFeedbackMessage("Paiement Konnect refuse ou expire.");
    } else {
      setFeedbackMessage("Paiement Konnect en cours de verification.");
    }

    if (Number.isFinite(paymentOrderId) && paymentOrderId > 0) {
      void refreshKonnectPaymentStatus(paymentOrderId).catch((statusError) => {
        setFeedbackMessage(
          statusError instanceof Error
            ? statusError.message
            : "Impossible de verifier le paiement.",
        );
      });
    }
  }, [paymentOrderId, paymentStatus, refreshKonnectPaymentStatus]);

  const renderedOrders = useMemo(() => visibleOrders, [visibleOrders]);

  async function handleInvoice(orderId: number) {
    try {
      const invoice = await getInvoice(orderId);
      const content = [
        `Facture: ${invoice.invoice_number}`,
        `Reservation: #${invoice.order_id}`,
        `Montant: ${invoice.amount} TND`,
        `Mode: ${invoice.payment_method || "carte"}`,
        `Reference: ${invoice.payment_reference || "-"}`,
        `Date de paiement: ${
          invoice.paid_at
            ? new Date(invoice.paid_at * 1000).toLocaleString("fr-TN")
            : "-"
        }`,
      ].join("\n");

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${invoice.invoice_number || `facture-${invoice.order_id}`}.txt`;
      anchor.click();
      URL.revokeObjectURL(url);

      setFeedbackMessage("Facture telechargee.");
    } catch (invoiceError) {
      setFeedbackMessage(
        invoiceError instanceof Error
          ? invoiceError.message
          : "Impossible de recuperer la facture.",
      );
    }
  }

  return (
    <section className="min-h-[72vh] overflow-hidden rounded-2xl bg-[#edf2fb] px-3 py-4 sm:rounded-3xl sm:px-6 sm:py-6 lg:px-10 lg:py-8">
      {feedbackMessage ? (
        <div className="fixed right-3 top-20 z-50 rounded-lg bg-[#111827] px-4 py-2 text-xs text-white shadow-xl sm:right-6 sm:top-24 sm:text-sm">
          {feedbackMessage}
        </div>
      ) : null}

      <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:gap-5 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-2xl font-bold leading-tight tracking-tight text-[#1f3d7a] sm:text-3xl lg:text-[42px]">
            Mes reservations
          </h1>
          <p className="mt-1 text-sm text-[#5f739b] sm:text-base">
            Suivez et gerez vos demandes de services comme dans vos favoris.
          </p>
        </div>

        <form
          onSubmit={(event) => {
            event.preventDefault();
            setSearchValue(searchInput);
          }}
          className="flex h-10 w-full max-w-97.5 items-center gap-2 rounded-full border border-[#cfdbf4] bg-white px-3 shadow-sm sm:h-12 sm:px-4"
        >
          <Search className="h-4 w-4 shrink-0 text-[#8da4cf]" />
          <input
            value={searchInput}
            onChange={(event) => setSearchInput(event.target.value)}
            placeholder="Rechercher une reservation..."
            className="w-full bg-transparent text-xs text-[#475467] outline-none placeholder:text-[#a8b7d3] sm:text-sm"
          />
        </form>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {TAB_ITEMS.map((tab) => {
          const isActive = activeTab === tab.key;
          const count = Number(stats[tab.key] ?? 0);

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors sm:gap-2 sm:px-4 sm:py-2 sm:text-sm ${
                isActive
                  ? "border-[#1c5fd4] bg-[#1c5fd4] text-white"
                  : "border-[#cfdbf4] bg-white text-[#375184] hover:border-[#b6caef] hover:bg-[#f4f8ff]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-semibold sm:text-[11px] ${
                  isActive
                    ? "bg-white/25 text-white"
                    : "bg-[#e8f0ff] text-[#2f5ec6]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {error ? (
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-600 sm:rounded-2xl sm:px-4 sm:py-3 sm:text-sm">
          {error}
        </div>
      ) : null}

      {loading ? (
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => {
            const heights = ["h-96", "h-100", "h-104"];
            const height = heights[index % heights.length];
            return (
              <div
                key={index}
                className={`${height} skeleton-alive rounded-xl bg-[#dce7ff] sm:rounded-2xl`}
              />
            );
          })}
        </div>
      ) : renderedOrders.length === 0 ? (
        <div className="rounded-2xl bg-[#f6f9ff] px-4 py-12 text-center sm:rounded-3xl sm:px-8 sm:py-16">
          <p className="text-xl font-bold text-[#1f3d7a] sm:text-2xl lg:text-[28px]">
            Aucune reservation pour le moment
          </p>
          <p className="mx-auto mt-2 max-w-125 text-sm text-[#5f739b] sm:mt-3 sm:text-base">
            Explorez des artisans et envoyez votre premiere demande de service.
          </p>
          <Link
            href="/artisans"
            className="mt-5 inline-flex rounded-full bg-[#1c5fd4] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#184fb2] sm:mt-7 sm:px-6 sm:py-3 sm:text-base"
          >
            Explorer les artisans
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:gap-6 xl:grid-cols-3">
          {renderedOrders.map((reservation) => (
            <ReservationCard
              key={reservation.id}
              reservation={reservation}
              artisan={artisanByPartnerId[reservation.partner_id] ?? null}
              busy={busyOrderId === reservation.id}
              onOpenEdit={setEditingReservation}
              onCancel={(orderId) => {
                void cancelReservation(orderId)
                  .then(() => setFeedbackMessage("Reservation annulee."))
                  .catch((cancelError) => {
                    setFeedbackMessage(
                      cancelError instanceof Error
                        ? cancelError.message
                        : "Impossible d'annuler cette reservation.",
                    );
                  });
              }}
              onPay={(orderId) => {
                void payReservation(orderId)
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
              onRebook={(orderId) => {
                void rebookReservation(orderId)
                  .then(() =>
                    setFeedbackMessage("Reservation recreee avec succes."),
                  )
                  .catch((rebookError) => {
                    setFeedbackMessage(
                      rebookError instanceof Error
                        ? rebookError.message
                        : "Impossible de reserver a nouveau.",
                    );
                  });
              }}
              onInvoice={handleInvoice}
            />
          ))}

          <NewServiceCard />
        </div>
      )}

      {editingReservation ? (
        <ReservationEditModal
          key={editingReservation.id}
          open
          reservation={editingReservation}
          busy={busyOrderId === editingReservation.id}
          onClose={() => setEditingReservation(null)}
          onSubmit={async (payload) => {
            const scheduledAtUnix = Math.floor(
              new Date(payload.scheduledAt).getTime() / 1000,
            );

            try {
              await updateReservation(editingReservation.id, {
                address: payload.address,
                notes: payload.notes,
                scheduled_at: Number.isFinite(scheduledAtUnix)
                  ? scheduledAtUnix
                  : undefined,
                total_price:
                  editingReservation.flow_type === "quote"
                    ? undefined
                    : payload.amount,
                requested_budget:
                  editingReservation.flow_type === "quote"
                    ? payload.amount
                    : undefined,
              });
              setEditingReservation(null);
              setFeedbackMessage("Reservation modifiee avec succes.");
            } catch (updateError) {
              setFeedbackMessage(
                updateError instanceof Error
                  ? updateError.message
                  : "Modification impossible.",
              );
            }
          }}
        />
      ) : null}
    </section>
  );
}
