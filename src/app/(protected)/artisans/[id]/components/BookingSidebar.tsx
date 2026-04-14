import { CalendarDays, ImagePlus, Wallet } from "lucide-react";

import type { BookingMode } from "../hooks/useArtisanProfile";

type BookingSidebarProps = {
  price: number;
  bookingMode: BookingMode;
  selectedDate: string;
  selectedSlot: string;
  address: string;
  reservationNotes: string;
  quoteDescription: string;
  quoteBudget: string;
  quoteFiles: File[];
  onModeChange: (value: BookingMode) => void;
  onDateChange: (value: string) => void;
  onSlotChange: (value: string) => void;
  onAddressChange: (value: string) => void;
  onReservationNotesChange: (value: string) => void;
  onQuoteDescriptionChange: (value: string) => void;
  onQuoteBudgetChange: (value: string) => void;
  onQuoteFilesChange: (files: File[]) => void;
  onSubmit: () => void;
  busy: boolean;
  message: string | null;
};

const TIME_SLOTS = ["09:00", "11:00", "14:00", "16:00"];

export default function BookingSidebar({
  price,
  bookingMode,
  selectedDate,
  selectedSlot,
  address,
  reservationNotes,
  quoteDescription,
  quoteBudget,
  quoteFiles,
  onModeChange,
  onDateChange,
  onSlotChange,
  onAddressChange,
  onReservationNotesChange,
  onQuoteDescriptionChange,
  onQuoteBudgetChange,
  onQuoteFilesChange,
  onSubmit,
  busy,
  message,
}: BookingSidebarProps) {
  const isQuote = bookingMode === "quote";

  return (
    <aside className="space-y-4">
      <section className="rounded-3xl border border-[#dfe5f0] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
        <div className="flex gap-2 rounded-2xl bg-[#f5f7fb] p-1">
          <button
            type="button"
            onClick={() => onModeChange("reservation")}
            className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold ${
              !isQuote ? "bg-white text-[#1d4ed8] shadow-sm" : "text-[#64748b]"
            }`}
          >
            Reserver
          </button>
          <button
            type="button"
            onClick={() => onModeChange("quote")}
            className={`flex-1 rounded-2xl px-4 py-3 text-sm font-semibold ${
              isQuote ? "bg-white text-[#1d4ed8] shadow-sm" : "text-[#64748b]"
            }`}
          >
            Demander un devis
          </button>
        </div>

        <div className="mt-5 rounded-3xl bg-[#eff4ff] p-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-[#47639a]">
            Tarif de reference
          </p>
          <p className="mt-2 text-4xl font-extrabold leading-none text-[#101828]">
            {Math.round(price || 0)}
            <span className="ml-1 text-2xl">TND</span>
            <span className="ml-1 text-sm font-medium text-[#6a7ca1]">
              {isQuote ? "budget indicatif" : "/ heure"}
            </span>
          </p>
        </div>

        <div className="mt-5 space-y-4">
          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#1f2f4a]">Adresse</span>
            <input
              value={address}
              onChange={(event) => onAddressChange(event.target.value)}
              placeholder="Adresse d'intervention"
              className="h-12 w-full rounded-2xl border border-[#d8deea] bg-[#fbfcff] px-4 text-sm text-[#1f2f4a] outline-none focus:border-[#1d4ed8]"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-semibold text-[#1f2f4a]">Date souhaitee</span>
            <span className="flex h-12 items-center gap-2 rounded-2xl border border-[#d8deea] bg-[#fbfcff] px-3">
              <CalendarDays className="h-4 w-4 text-[#3559a8]" />
              <input
                type="date"
                value={selectedDate}
                onChange={(event) => onDateChange(event.target.value)}
                className="w-full bg-transparent text-sm text-[#1f2f4a] outline-none"
              />
            </span>
          </label>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-[#1f2f4a]">Creneau horaire</p>
            <div className="grid grid-cols-2 gap-2">
              {TIME_SLOTS.map((slot) => {
                const isSelected = slot === selectedSlot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => onSlotChange(slot)}
                    className={`h-10 rounded-xl border text-sm font-semibold ${
                      isSelected
                        ? "border-[#2d5dd4] bg-[#eaf1ff] text-[#1c4ec6]"
                        : "border-[#d8deea] bg-white text-[#4f6186] hover:border-[#b8c8e3]"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>

          {isQuote ? (
            <>
              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#1f2f4a]">
                  Budget estime
                </span>
                <span className="flex h-12 items-center gap-2 rounded-2xl border border-[#d8deea] bg-[#fbfcff] px-3">
                  <Wallet className="h-4 w-4 text-[#3559a8]" />
                  <input
                    type="number"
                    min={0}
                    value={quoteBudget}
                    onChange={(event) => onQuoteBudgetChange(event.target.value)}
                    placeholder="Votre budget en TND"
                    className="w-full bg-transparent text-sm text-[#1f2f4a] outline-none"
                  />
                </span>
              </label>

              <label className="block space-y-2">
                <span className="text-sm font-semibold text-[#1f2f4a]">Description du besoin</span>
                <textarea
                  rows={5}
                  value={quoteDescription}
                  onChange={(event) => onQuoteDescriptionChange(event.target.value)}
                  placeholder="Expliquez le probleme, les travaux attendus et toute contrainte utile."
                  className="w-full rounded-2xl border border-[#d8deea] bg-[#fbfcff] px-4 py-3 text-sm text-[#1f2f4a] outline-none focus:border-[#1d4ed8]"
                />
              </label>

              <div className="space-y-2">
                <span className="text-sm font-semibold text-[#1f2f4a]">Ajouter des images</span>
                <label className="flex min-h-24 cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-[#bfd1f0] bg-[#f7faff] px-4 py-4 text-center text-sm text-[#4f6186]">
                  <ImagePlus className="h-5 w-5 text-[#3559a8]" />
                  <span>Ajoutez jusqu&apos;a quelques photos pour aider l&apos;artisan.</span>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={(event) =>
                      onQuoteFilesChange(Array.from(event.target.files ?? []))
                    }
                    className="hidden"
                  />
                </label>
                {quoteFiles.length > 0 ? (
                  <p className="text-xs text-[#5f6f8f]">{quoteFiles.length} image(s) selectionnee(s)</p>
                ) : null}
              </div>
            </>
          ) : (
            <label className="block space-y-2">
              <span className="text-sm font-semibold text-[#1f2f4a]">Notes complementaires</span>
              <textarea
                rows={4}
                value={reservationNotes}
                onChange={(event) => onReservationNotesChange(event.target.value)}
                placeholder="Indiquez l'acces, l'urgence ou les details utiles avant l'intervention."
                className="w-full rounded-2xl border border-[#d8deea] bg-[#fbfcff] px-4 py-3 text-sm text-[#1f2f4a] outline-none focus:border-[#1d4ed8]"
              />
            </label>
          )}
        </div>

        <button
          type="button"
          onClick={onSubmit}
          disabled={busy}
          className={`mt-5 inline-flex h-12 w-full items-center justify-center rounded-2xl text-sm font-semibold text-white ${
            busy ? "cursor-wait bg-[#88a3df]" : "bg-[#1f4fbf] hover:bg-[#1a46aa]"
          }`}
        >
          {busy
            ? "Envoi en cours..."
            : isQuote
              ? "Envoyer ma demande de devis"
              : "Confirmer ma reservation"}
        </button>

        {message ? (
          <p className="mt-3 text-center text-xs font-medium text-[#5f6f8f]">{message}</p>
        ) : (
          <p className="mt-3 text-center text-xs text-[#7a88a5]">
            {isQuote
              ? "L'artisan vous repondra avec un prix et un message."
              : "Le paiement pourra etre finalise depuis votre espace client."}
          </p>
        )}
      </section>

      <section className="rounded-3xl border border-[#dfe5f0] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-extrabold text-[#2f4f92]">POURQUOI SIANA PRO ?</p>
        <ul className="mt-3 space-y-2.5 text-sm text-[#31466d]">
          <li>Artisans verifies et qualifies</li>
          <li>Devis centralises dans votre espace client</li>
          <li>Paiement et factures faciles a retrouver</li>
        </ul>
      </section>
    </aside>
  );
}
