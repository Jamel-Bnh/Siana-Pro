"use client";

import { useState } from "react";
import type { PublicArtisan } from "@/types/public-services";
import type { ViewerProfile } from "../hooks/useFavoris";

interface BookingModalProps {
  artisan: PublicArtisan | null;
  profile: ViewerProfile | null;
  busy: boolean;
  error: string | null;
  onClose: () => void;
  onSubmit: (payload: {
    partnerId: number;
    address: string;
    notes: string;
    scheduledAt: string;
    totalPrice: number;
  }) => Promise<void>;
}

export default function BookingModal({
  artisan,
  profile,
  busy,
  error,
  onClose,
  onSubmit,
}: BookingModalProps) {
  const [address, setAddress] = useState(() => profile?.address?.trim() || "");
  const [notes, setNotes] = useState("");
  const [scheduledAt, setScheduledAt] = useState("");
  const [budget, setBudget] = useState("");

  if (!artisan) {
    return null;
  }

  const defaultPrice = artisan.base_price && artisan.base_price > 0 ? artisan.base_price : 0;
  const totalPrice = defaultPrice > 0 ? defaultPrice : Number(budget || 0);

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/55 px-4">
      <div className="w-full max-w-[560px] rounded-[32px] bg-[#fffdf9] p-7 shadow-[0_30px_90px_rgba(0,0,0,0.3)]">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="text-[28px] font-bold text-[#1f130f]">Reserver {artisan.name}</p>
            <p className="text-sm text-[#9b7156]">
              {defaultPrice > 0
                ? `Tarif de base: ${Math.round(defaultPrice)} TND/h`
                : "Cet artisan travaille sur devis. Indiquez votre budget."}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#ead8c7] px-3 py-1.5 text-sm text-[#8f654b]"
          >
            Fermer
          </button>
        </div>

        <div className="grid gap-4">
          <input
            type="text"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            placeholder="Adresse d'intervention"
            className="w-full rounded-2xl border border-[#ead8c7] bg-white px-4 py-3 text-sm text-[#3d2a22] outline-none focus:border-[#ff6b00]"
          />

          <input
            type="datetime-local"
            value={scheduledAt}
            onChange={(event) => setScheduledAt(event.target.value)}
            className="w-full rounded-2xl border border-[#ead8c7] bg-white px-4 py-3 text-sm text-[#3d2a22] outline-none focus:border-[#ff6b00]"
          />

          {defaultPrice <= 0 ? (
            <input
              type="number"
              min="1"
              value={budget}
              onChange={(event) => setBudget(event.target.value)}
              placeholder="Votre budget en TND"
              className="w-full rounded-2xl border border-[#ead8c7] bg-white px-4 py-3 text-sm text-[#3d2a22] outline-none focus:border-[#ff6b00]"
            />
          ) : null}

          <textarea
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
            placeholder="Precisez votre besoin..."
            rows={5}
            className="w-full rounded-[24px] border border-[#ead8c7] bg-white px-4 py-3 text-sm text-[#3d2a22] outline-none focus:border-[#ff6b00]"
          />
        </div>

        {error ? (
          <p className="mt-4 rounded-2xl bg-[#fff1e8] px-4 py-3 text-sm text-[#b64512]">{error}</p>
        ) : null}

        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="text-sm text-[#8f654b]">
            {totalPrice > 0 ? `Montant envoye: ${Math.round(totalPrice)} TND` : "Renseignez un budget positif."}
          </div>
          <button
            type="button"
            disabled={busy}
            onClick={() => void onSubmit({
              partnerId: artisan.id,
              address,
              notes,
              scheduledAt,
              totalPrice,
            })}
            className={`rounded-full px-6 py-3 text-base font-semibold text-white ${
              busy ? "cursor-wait bg-[#f5a775]" : "bg-[#ff6b00] hover:bg-[#e55f00]"
            }`}
          >
            {busy ? "Envoi..." : "Confirmer la reservation"}
          </button>
        </div>
      </div>
    </div>
  );
}
