"use client";

import { useMemo, useState } from "react";
import { CalendarDays, FileImage, MapPin, Send } from "lucide-react";

import { usePartnerQuotes } from "../hooks/usePartnerQuotes";

function formatDate(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "Flexible";
  }

  return new Date(unixTimestamp * 1000).toLocaleString("fr-TN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function PartnerQuotesPageContent() {
  const { quotes, loading, error, busyQuoteId, submitOffer } = usePartnerQuotes();

  const [offerValues, setOfferValues] = useState<Record<number, { price: string; message: string }>>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  const counters = useMemo(() => {
    return {
      requested: quotes.filter((quote) => quote.quote_status === "requested").length,
      offered: quotes.filter((quote) => quote.quote_status === "offered").length,
      accepted: quotes.filter((quote) => quote.quote_status === "accepted").length,
    };
  }, [quotes]);

  return (
    <section className="min-h-[72vh] rounded-[32px] bg-[#f4f7fd] px-6 py-8">
      {feedback ? (
        <div className="mb-5 rounded-2xl bg-[#101828] px-4 py-3 text-sm text-white">
          {feedback}
        </div>
      ) : null}

      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h1 className="text-[38px] font-bold tracking-tight text-[#101828]">
            Demandes de devis
          </h1>
          <p className="mt-2 text-sm text-[#667085]">
            Repondez aux demandes entrantes avec un prix clair et une proposition concise.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm">
            <p className="text-[#667085]">Nouveaux</p>
            <p className="text-xl font-bold text-[#1d4ed8]">{counters.requested}</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm">
            <p className="text-[#667085]">Offres envoyees</p>
            <p className="text-xl font-bold text-[#f97316]">{counters.offered}</p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-3 text-sm shadow-sm">
            <p className="text-[#667085]">Acceptees</p>
            <p className="text-xl font-bold text-[#16a34a]">{counters.accepted}</p>
          </div>
        </div>
      </div>

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-2">
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-96 rounded-[28px] bg-white" />
            ))
          : quotes.map((quote) => {
              const state = offerValues[quote.id] ?? { price: "", message: quote.quote_response || "" };

              return (
                <article
                  key={quote.id}
                  className="rounded-[28px] border border-[#dde5f1] bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-lg font-semibold text-[#101828]">
                        {quote.customer?.name || quote.customer?.username || `Client #${quote.customer_id}`}
                      </p>
                      <p className="mt-1 text-sm text-[#667085]">
                        {quote.service_label || "Service"} · #{quote.id}
                      </p>
                    </div>
                    <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                      {quote.quote_status}
                    </span>
                  </div>

                  <div className="mt-4 grid gap-3 text-sm text-[#475467]">
                    <p className="inline-flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-[#98a2b3]" />
                      {quote.address || "Adresse non renseignee"}
                    </p>
                    <p className="inline-flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-[#98a2b3]" />
                      {formatDate(quote.scheduled_at)}
                    </p>
                    {quote.requested_budget > 0 ? (
                      <p className="text-sm font-medium text-[#1f2a44]">
                        Budget client: {Math.round(quote.requested_budget)} TND
                      </p>
                    ) : null}
                  </div>

                  <div className="mt-4 rounded-2xl bg-[#f8fafc] p-4 text-sm text-[#344054]">
                    {quote.notes}
                  </div>

                  {quote.quote_images.length > 0 ? (
                    <div className="mt-4">
                      <p className="inline-flex items-center gap-2 text-sm font-medium text-[#1f2a44]">
                        <FileImage className="h-4 w-4" />
                        Photos jointes
                      </p>
                      <div className="mt-3 grid grid-cols-3 gap-3">
                        {quote.quote_images.slice(0, 3).map((image) => (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            key={image}
                            src={image}
                            alt="Illustration du devis"
                            className="h-24 w-full rounded-2xl object-cover"
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-5 grid gap-3">
                    <input
                      type="number"
                      min={1}
                      value={state.price}
                      onChange={(event) =>
                        setOfferValues((prev) => ({
                          ...prev,
                          [quote.id]: { ...state, price: event.target.value },
                        }))
                      }
                      placeholder="Prix propose en TND"
                      className="h-12 rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
                    />

                    <textarea
                      rows={4}
                      value={state.message}
                      onChange={(event) =>
                        setOfferValues((prev) => ({
                          ...prev,
                          [quote.id]: { ...state, message: event.target.value },
                        }))
                      }
                      placeholder="Expliquez ce que comprend votre offre, les delais et les conditions."
                      className="rounded-2xl border border-[#d0d5dd] px-4 py-3 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
                    />

                    <button
                      type="button"
                      disabled={busyQuoteId === quote.id}
                      onClick={() => {
                        const price = Number(state.price || 0);
                        void submitOffer(quote.id, {
                          price,
                          message: state.message,
                          scheduledAt: quote.scheduled_at || undefined,
                        })
                          .then(() => setFeedback("Offre envoyee avec succes."))
                          .catch((submitError) => {
                            setFeedback(
                              submitError instanceof Error
                                ? submitError.message
                                : "Impossible d'envoyer cette offre.",
                            );
                          });
                      }}
                      className="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-[#1d4ed8] text-sm font-semibold text-white hover:bg-[#163fb3] disabled:opacity-60"
                    >
                      <Send className="h-4 w-4" />
                      {busyQuoteId === quote.id ? "Envoi..." : "Envoyer une offre"}
                    </button>
                  </div>
                </article>
              );
            })}
      </div>
    </section>
  );
}
