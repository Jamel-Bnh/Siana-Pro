"use client";

import QuoteFlashBanner from "./QuoteFlashBanner";
import QuoteRequestCard from "./QuoteRequestCard";
import QuoteTabs from "./QuoteTabs";
import { usePartnerQuotes } from "../hooks/devis";

export default function PartnerQuotesPageContent() {
  const {
    activeTab,
    setActiveTab,
    loading,
    error,
    counts,
    displayedQuotes,
    sendingOfferId,
    rejectingOrderId,
    sendQuickOffer,
    rejectQuote,
  } = usePartnerQuotes();
  const joinedCount = counts.new + counts.editing + counts.eliminated;

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1280px] rounded-[28px] bg-[#f4f7fd] p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h1 className="text-[50px] leading-none font-extrabold tracking-tight text-[#111827]">Demandes de devis</h1>
            <p className="mt-2 text-[26px] font-medium text-[#5f76a4]">
              Gerez vos opportunites entrantes et envoyez vos meilleures offres.
            </p>
          </div>

          <QuoteTabs activeTab={activeTab} counts={counts} onChange={setActiveTab} />
        </div>

        {error ? (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        ) : null}

        <div className="mt-6 grid gap-4 xl:grid-cols-2">
          {loading
            ? Array.from({ length: 2 }).map((_, index) => (
                <div key={index} className="h-[420px] rounded-2xl bg-white" />
              ))
            : displayedQuotes.slice(0, 8).map((order) => (
                  <QuoteRequestCard
                    key={order.id}
                    order={order}
                    sendingOffer={sendingOfferId === order.id}
                    rejecting={rejectingOrderId === order.id}
                      onSendOffer={(selectedOrder, offer) => void sendQuickOffer(selectedOrder, offer)}
                    onReject={(orderId, reason) => void rejectQuote(orderId, reason)}
                  />
                ))}
        </div>

        {!loading && displayedQuotes.length === 0 ? (
          <div className="mt-5 rounded-2xl border border-dashed border-[#ccd5e5] bg-white px-6 py-12 text-center">
            <p className="text-lg font-bold text-[#1f2937]">Aucun devis pour le moment.</p>
            <p className="mt-2 text-sm text-[#64748b]">Les nouvelles demandes apparaitront ici automatiquement.</p>
          </div>
        ) : null}

        <QuoteFlashBanner joinedCount={joinedCount} />
      </div>
    </section>
  );
}
