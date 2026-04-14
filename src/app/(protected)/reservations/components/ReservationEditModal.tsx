"use client";

import { useState } from "react";
import { X } from "lucide-react";
import type { ReservationOrder } from "../hooks/useReservations";

interface ReservationEditModalProps {
  open: boolean;
  reservation: ReservationOrder | null;
  busy: boolean;
  onClose: () => void;
  onSubmit: (payload: {
    address: string;
    notes: string;
    scheduledAt: string;
    amount: number;
  }) => Promise<void>;
}

function toDateTimeLocal(unixTimestamp: number) {
  if (!unixTimestamp || unixTimestamp <= 0) {
    return "";
  }

  const date = new Date(unixTimestamp * 1000);
  const timezoneOffset = date.getTimezoneOffset() * 60000;
  const local = new Date(date.getTime() - timezoneOffset);
  return local.toISOString().slice(0, 16);
}

export default function ReservationEditModal({
  open,
  reservation,
  busy,
  onClose,
  onSubmit,
}: ReservationEditModalProps) {
  const [address, setAddress] = useState(() => reservation?.address || "");
  const [notes, setNotes] = useState(() => reservation?.notes || "");
  const [scheduledAt, setScheduledAt] = useState(() => toDateTimeLocal(reservation?.scheduled_at ?? 0));
  const [amount, setAmount] = useState(() =>
    Number(
      reservation?.flow_type === "quote"
        ? reservation?.requested_budget || reservation?.total_price || 0
        : reservation?.total_price || 0,
    ),
  );
  const [error, setError] = useState<string | null>(null);

  if (!open || !reservation) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4">
      <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#eceef2] px-6 py-4">
          <h2 className="text-xl font-semibold text-[#1f2b44]">
            {reservation.flow_type === "quote" ? "Modifier la demande de devis" : "Modifier la réservation"}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#667085] hover:bg-[#f3f4f6]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          className="space-y-4 px-6 py-5"
          onSubmit={(event) => {
            event.preventDefault();

            if (!address.trim()) {
              setError("L'adresse est obligatoire.");
              return;
            }

            if (!scheduledAt) {
              setError("La date d'intervention est obligatoire.");
              return;
            }

            if (!Number.isFinite(amount) || amount <= 0) {
              setError("Le budget doit être supérieur à 0.");
              return;
            }

            setError(null);
            void onSubmit({
              address,
              notes,
              scheduledAt,
              amount,
            });
          }}
        >
          <label className="block space-y-1">
            <span className="text-sm font-medium text-[#475467]">Adresse d&apos;intervention</span>
            <input
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              className="h-11 w-full rounded-lg border border-[#d6dae2] px-3 text-sm text-[#111827] outline-none focus:border-[#ff6b00]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium text-[#475467]">Date et heure</span>
            <input
              type="datetime-local"
              value={scheduledAt}
              onChange={(event) => setScheduledAt(event.target.value)}
              className="h-11 w-full rounded-lg border border-[#d6dae2] px-3 text-sm text-[#111827] outline-none focus:border-[#ff6b00]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium text-[#475467]">
              {reservation.flow_type === "quote" ? "Budget souhaite (TND)" : "Budget (TND)"}
            </span>
            <input
              type="number"
              min={1}
              value={amount}
              onChange={(event) => setAmount(Number(event.target.value))}
              className="h-11 w-full rounded-lg border border-[#d6dae2] px-3 text-sm text-[#111827] outline-none focus:border-[#ff6b00]"
            />
          </label>

          <label className="block space-y-1">
            <span className="text-sm font-medium text-[#475467]">Notes</span>
            <textarea
              rows={4}
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              className="w-full rounded-lg border border-[#d6dae2] px-3 py-2 text-sm text-[#111827] outline-none focus:border-[#ff6b00]"
            />
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-11 rounded-lg border border-[#d8dde6] px-5 text-sm font-medium text-[#4b5565] hover:bg-[#f7f8fa]"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={busy}
              className="h-11 rounded-lg bg-[#ff6b00] px-5 text-sm font-semibold text-white hover:bg-[#e86000] disabled:opacity-60"
            >
              {busy ? "Enregistrement..." : "Enregistrer"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
