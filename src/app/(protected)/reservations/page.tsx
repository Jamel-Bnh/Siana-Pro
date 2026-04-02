"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { Search } from "lucide-react";
import ReservationCard from "./components/ReservationCard";
import ReservationEditModal from "./components/ReservationEditModal";
import ReservationsFooter from "./components/ReservationsFooter";
import ReservationsNavbar from "./components/ReservationsNavbar";
import ReservationsTabs from "./components/ReservationsTabs";
import NewServiceCard from "./components/NewServiceCard";
import { useReservations, type ReservationOrder } from "./hooks/useReservations";

function ReservationPageInner() {
  const {
    profile,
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
    rebookReservation,
    getInvoice,
  } = useReservations();

  const [searchInput, setSearchInput] = useState(searchValue);
  const [editingReservation, setEditingReservation] = useState<ReservationOrder | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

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

  const renderedOrders = useMemo(() => {
    return visibleOrders;
  }, [visibleOrders]);

  async function handleInvoice(orderId: number) {
    try {
      const invoice = await getInvoice(orderId);
      const content = [
        `Facture: ${invoice.invoice_number}`,
        `Réservation: #${invoice.order_id}`,
        `Montant: ${invoice.amount} TND`,
        `Mode: ${invoice.payment_method || "carte"}`,
        `Référence: ${invoice.payment_reference || "-"}`,
        `Date de paiement: ${invoice.paid_at ? new Date(invoice.paid_at * 1000).toLocaleString("fr-TN") : "-"}`,
      ].join("\n");

      const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${invoice.invoice_number || `facture-${invoice.order_id}`}.txt`;
      anchor.click();
      URL.revokeObjectURL(url);

      setFeedbackMessage("Facture téléchargée.");
    } catch (invoiceError) {
      setFeedbackMessage(invoiceError instanceof Error ? invoiceError.message : "Impossible de récupérer la facture.");
    }
  }

  return (
    <div className="min-h-screen bg-[#f4f4f5]">
      <ReservationsNavbar profile={profile} />

      {feedbackMessage ? (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-[#111827] px-5 py-3 text-sm text-white shadow-xl">
          {feedbackMessage}
        </div>
      ) : null}

      <main className="mx-auto w-full max-w-360 px-7 py-8">
        <section className="mb-8 flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
          <div>
            <h1 className="text-4xl font-semibold leading-tight text-[#121f3d] md:text-5xl xl:text-6xl">Mes Réservations</h1>
            <p className="mt-2 max-w-190 text-base leading-relaxed text-[#52607a] md:text-lg">
              Gérez vos demandes de services actuelles et passées, suivez l&apos;état d&apos;avancement et contactez vos artisans.
            </p>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              setSearchValue(searchInput);
            }}
            className="flex h-12 w-full max-w-97.5 items-center gap-2 rounded-xl border border-[#d4d8df] bg-white px-3"
          >
            <Search className="h-4 w-4 text-[#98a2b3]" />
            <input
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Rechercher une réservation..."
              className="w-full bg-transparent text-sm text-[#475467] outline-none placeholder:text-[#b0b8c7]"
            />
          </form>
        </section>

        <ReservationsTabs activeTab={activeTab} stats={stats} onTabChange={setActiveTab} />

        {error ? (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </div>
        ) : null}

        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2 xl:grid-cols-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-115 animate-pulse rounded-2xl bg-[#e9eaee]" />
            ))
          ) : (
            <>
              {renderedOrders.map((reservation) => (
                <ReservationCard
                  key={reservation.id}
                  reservation={reservation}
                  artisan={artisanByPartnerId[reservation.partner_id] ?? null}
                  busy={busyOrderId === reservation.id}
                  onOpenEdit={setEditingReservation}
                  onCancel={(orderId) => {
                    void cancelReservation(orderId)
                      .then(() => setFeedbackMessage("Réservation annulée."))
                      .catch((cancelError) => {
                        setFeedbackMessage(
                          cancelError instanceof Error
                            ? cancelError.message
                            : "Impossible d'annuler cette réservation.",
                        );
                      });
                  }}
                  onPay={(orderId) => {
                    void payReservation(orderId)
                      .then(() => setFeedbackMessage("Paiement enregistré avec succès."))
                      .catch((payError) => {
                        setFeedbackMessage(payError instanceof Error ? payError.message : "Paiement impossible.");
                      });
                  }}
                  onRebook={(orderId) => {
                    void rebookReservation(orderId)
                      .then(() => setFeedbackMessage("Réservation recréée avec succès."))
                      .catch((rebookError) => {
                        setFeedbackMessage(
                          rebookError instanceof Error
                            ? rebookError.message
                            : "Impossible de réserver à nouveau.",
                        );
                      });
                  }}
                  onInvoice={handleInvoice}
                />
              ))}

              <NewServiceCard />
            </>
          )}
        </section>
      </main>

      <ReservationsFooter />

      {editingReservation ? (
        <ReservationEditModal
          key={editingReservation.id}
          open
          reservation={editingReservation}
          busy={busyOrderId === editingReservation.id}
          onClose={() => setEditingReservation(null)}
          onSubmit={async (payload) => {
            const scheduledAtUnix = Math.floor(new Date(payload.scheduledAt).getTime() / 1000);

            try {
              await updateReservation(editingReservation.id, {
                address: payload.address,
                notes: payload.notes,
                scheduled_at: Number.isFinite(scheduledAtUnix) ? scheduledAtUnix : undefined,
                total_price: payload.totalPrice,
              });
              setEditingReservation(null);
              setFeedbackMessage("Réservation modifiée avec succès.");
            } catch (updateError) {
              setFeedbackMessage(updateError instanceof Error ? updateError.message : "Modification impossible.");
            }
          }}
        />
      ) : null}
    </div>
  );
}

export default function ReservationsPage() {
  return (
    <Suspense>
      <ReservationPageInner />
    </Suspense>
  );
}
