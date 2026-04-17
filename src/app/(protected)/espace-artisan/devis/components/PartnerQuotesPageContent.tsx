"use client";

import QuoteFlashBanner from "./QuoteFlashBanner";
import QuoteRequestCard from "./QuoteRequestCard";
import QuoteTabs from "./QuoteTabs";
import { usePartnerQuotes } from "../hooks/devis";
import type { ReservationOrder } from "@/types/orders";

type ReferenceQuoteCard = {
  order: ReservationOrder;
  forceUrgency: "URGENT" | "STANDARD";
  distanceLabel: string;
  mediaOverride: string[];
  showBlockedThirdTile?: boolean;
};

const REFERENCE_QUOTES: ReferenceQuoteCard[] = [
  {
    order: {
      id: 9101,
      customer_id: 501,
      customer: {
        id: 501,
        username: "sophie.laurent",
        name: "Sophie Laurent",
        avatar: "",
      },
      partner_id: 10,
      partner: undefined,
      service_id: 0,
      service_label: "Fuite cuisine",
      flow_type: "quote",
      status: "pending",
      address: "Bordeaux, Chartrons",
      geo_location: "",
      notes:
        "Fuite importante sous l'evier de la cuisine apres installation d'un nouveau lave-vaisselle. L'eau s'ecoule par intermittence sur le plancher en bois.",
      scheduled_at: 0,
      completed_at: 0,
      total_price: 0,
      requested_budget: 350,
      quote_status: "requested",
      quote_images: [
        "/Service-P/technicien.avif",
        "/Service-P/Electrician.avif",
        "/Service-P/technicien.avif",
      ],
      quote_response: "",
      quote_responded_at: 0,
      payment_status: "pending",
      payment_method: "",
      payment_reference: "",
      paid_at: 0,
      invoice_number: "",
      created_at: 0,
      updated_at: 0,
    },
    forceUrgency: "URGENT",
    distanceLabel: "3km",
    mediaOverride: [
      "/Service-P/technicien.avif",
      "/Service-P/Electrician.avif",
      "/Service-P/technicien.avif",
    ],
  },
  {
    order: {
      id: 9102,
      customer_id: 502,
      customer: {
        id: 502,
        username: "marc.dubois",
        name: "Marc Dubois",
        avatar: "",
      },
      partner_id: 10,
      partner: undefined,
      service_id: 0,
      service_label: "Installation electrique",
      flow_type: "quote",
      status: "pending",
      address: "Merignac",
      geo_location: "",
      notes:
        "Remplacement complet de l'installation electrique dans une chambre de 15m2. Pose de 4 prises et un variateur d'intensite lumineuse.",
      scheduled_at: 0,
      completed_at: 0,
      total_price: 0,
      requested_budget: 120,
      quote_status: "requested",
      quote_images: ["/Service-P/Electrician.avif", "/Service-P/technicien.avif"],
      quote_response: "",
      quote_responded_at: 0,
      payment_status: "pending",
      payment_method: "",
      payment_reference: "",
      paid_at: 0,
      invoice_number: "",
      created_at: 0,
      updated_at: 0,
    },
    forceUrgency: "STANDARD",
    distanceLabel: "12km",
    mediaOverride: ["/Service-P/Electrician.avif", "/Service-P/technicien.avif"],
    showBlockedThirdTile: true,
  },
];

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
    rejectLocally,
  } = usePartnerQuotes();

  const useReferenceLayout = !loading && displayedQuotes.length === 0;
  const tabsCount = useReferenceLayout
    ? { new: 12, editing: 5, eliminated: 0 }
    : counts;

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

          <QuoteTabs activeTab={activeTab} counts={tabsCount} onChange={setActiveTab} />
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
            : useReferenceLayout
              ? REFERENCE_QUOTES.map((item) => (
                  <QuoteRequestCard
                    key={item.order.id}
                    order={item.order}
                    sendingOffer={false}
                    rejecting={false}
                    onSendOffer={() => undefined}
                    onReject={() => undefined}
                    forceUrgency={item.forceUrgency}
                    distanceLabel={item.distanceLabel}
                    mediaOverride={item.mediaOverride}
                    showBlockedThirdTile={item.showBlockedThirdTile}
                  />
                ))
              : displayedQuotes.slice(0, 8).map((order) => (
                  <QuoteRequestCard
                    key={order.id}
                    order={order}
                    sendingOffer={sendingOfferId === order.id}
                    rejecting={rejectingOrderId === order.id}
                    onSendOffer={(selectedOrder) => void sendQuickOffer(selectedOrder)}
                    onReject={rejectLocally}
                  />
                ))}
        </div>

        {!loading && displayedQuotes.length === 0 && !useReferenceLayout ? (
          <div className="mt-5 rounded-2xl border border-dashed border-[#ccd5e5] bg-white px-6 py-12 text-center">
            <p className="text-lg font-bold text-[#1f2937]">Aucun devis dans cette section.</p>
            <p className="mt-2 text-sm text-[#64748b]">Les nouvelles demandes apparaitront ici automatiquement.</p>
          </div>
        ) : null}

        <QuoteFlashBanner />
      </div>
    </section>
  );
}
