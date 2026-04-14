"use client";

import { CalendarDays, CircleCheckBig, MapPin, Play, ShieldCheck } from "lucide-react";

import { usePartnerReservations } from "../hooks/usePartnerReservations";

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

export default function PartnerReservationsPageContent() {
  const { reservations, loading, error, busyOrderId, updateStatus } = usePartnerReservations();

  return (
    <section className="min-h-[72vh] rounded-[32px] bg-[#f4f7fd] px-6 py-8">
      <div className="mb-6">
        <h1 className="text-[38px] font-bold tracking-tight text-[#101828]">Mes reservations</h1>
        <p className="mt-2 text-sm text-[#667085]">
          Suivez les missions confirmees et mettez a jour leur avancement en quelques clics.
        </p>
      </div>

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-2">
        {loading
          ? Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="h-72 rounded-[28px] bg-white" />
            ))
          : reservations.map((reservation) => (
              <article
                key={reservation.id}
                className="rounded-[28px] border border-[#dde5f1] bg-white p-5 shadow-[0_16px_40px_rgba(15,23,42,0.08)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-lg font-semibold text-[#101828]">
                      {reservation.service_label || "Service"}
                    </p>
                    <p className="mt-1 text-sm text-[#667085]">
                      Client: {reservation.customer?.name || reservation.customer?.username || `#${reservation.customer_id}`}
                    </p>
                  </div>

                  <span className="rounded-full bg-[#eef4ff] px-3 py-1 text-xs font-semibold text-[#1d4ed8]">
                    {reservation.status}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 text-sm text-[#475467]">
                  <p className="inline-flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-[#98a2b3]" />
                    {formatDate(reservation.scheduled_at)}
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-[#98a2b3]" />
                    {reservation.address || "Adresse non renseignee"}
                  </p>
                  <p className="inline-flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-[#98a2b3]" />
                    {Math.round(reservation.total_price)} TND · Paiement {reservation.payment_status}
                  </p>
                </div>

                {reservation.notes ? (
                  <div className="mt-4 rounded-2xl bg-[#f8fafc] p-4 text-sm text-[#344054]">
                    {reservation.notes}
                  </div>
                ) : null}

                <div className="mt-5 flex flex-wrap gap-3">
                  {reservation.status === "pending" ? (
                    <button
                      type="button"
                      disabled={busyOrderId === reservation.id}
                      onClick={() => void updateStatus(reservation.id, "confirmed")}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-[#1d4ed8] px-5 text-sm font-semibold text-white hover:bg-[#163fb3] disabled:opacity-60"
                    >
                      <ShieldCheck className="h-4 w-4" />
                      Confirmer
                    </button>
                  ) : null}

                  {reservation.status === "confirmed" ? (
                    <button
                      type="button"
                      disabled={busyOrderId === reservation.id}
                      onClick={() => void updateStatus(reservation.id, "in_progress")}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-[#f97316] px-5 text-sm font-semibold text-white hover:bg-[#ea670f] disabled:opacity-60"
                    >
                      <Play className="h-4 w-4" />
                      Demarrer
                    </button>
                  ) : null}

                  {reservation.status === "in_progress" ? (
                    <button
                      type="button"
                      disabled={busyOrderId === reservation.id}
                      onClick={() => void updateStatus(reservation.id, "completed")}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl bg-[#16a34a] px-5 text-sm font-semibold text-white hover:bg-[#15803d] disabled:opacity-60"
                    >
                      <CircleCheckBig className="h-4 w-4" />
                      Terminer
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
      </div>
    </section>
  );
}
