import { CalendarDays } from "lucide-react";

type BookingSidebarProps = {
  price: number;
  selectedDate: string;
  selectedSlot: string;
  onDateChange: (value: string) => void;
  onSlotChange: (value: string) => void;
  onSubmit: () => void;
  busy: boolean;
  message: string | null;
};

const TIME_SLOTS = ["09:00", "11:00", "14:00", "16:00"];

export default function BookingSidebar({
  price,
  selectedDate,
  selectedSlot,
  onDateChange,
  onSlotChange,
  onSubmit,
  busy,
  message,
}: BookingSidebarProps) {
  return (
    <aside className="space-y-4">
      <section className="rounded-2xl border border-[#dfe5f0] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#6a7ca1]">Tarif indicatif</p>
        <p className="mt-1 text-4xl font-extrabold leading-none text-[#101828]">
          {Math.round(price)}
          <span className="ml-1 text-2xl">TND</span>
          <span className="ml-1 text-sm font-medium text-[#6a7ca1]">/ heure</span>
        </p>

        <div className="mt-5">
          <p className="mb-2 text-sm font-semibold text-[#1f2f4a]">Selectionnez une date</p>
          <label className="flex h-11 items-center gap-2 rounded-lg border border-[#d8deea] bg-[#fbfcff] px-3">
            <CalendarDays className="h-4 w-4 text-[#3559a8]" />
            <input
              type="date"
              value={selectedDate}
              onChange={(event) => onDateChange(event.target.value)}
              className="w-full bg-transparent text-sm text-[#1f2f4a] outline-none"
            />
          </label>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-sm font-semibold text-[#1f2f4a]">Creneau horaire</p>
          <div className="grid grid-cols-2 gap-2">
            {TIME_SLOTS.map((slot) => {
              const isSelected = slot === selectedSlot;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => onSlotChange(slot)}
                  className={`h-10 rounded-lg border text-sm font-semibold transition-colors ${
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

        <button
          type="button"
          onClick={onSubmit}
          disabled={busy}
          className={`mt-5 inline-flex h-11 w-full items-center justify-center rounded-lg text-sm font-semibold text-white transition-colors ${
            busy ? "cursor-wait bg-[#88a3df]" : "bg-[#1f4fbf] hover:bg-[#1a46aa]"
          }`}
        >
          {busy ? "Envoi en cours..." : "Demander un devis"}
        </button>

        {message ? (
          <p className="mt-3 text-center text-xs font-medium text-[#5f6f8f]">{message}</p>
        ) : (
          <p className="mt-3 text-center text-xs text-[#7a88a5]">Pas de paiement requis maintenant</p>
        )}
      </section>

      <section className="rounded-2xl border border-[#dfe5f0] bg-white p-5 shadow-[0_2px_12px_rgba(15,23,42,0.06)]">
        <p className="text-sm font-extrabold text-[#2f4f92]">POURQUOI SIANA PRO ?</p>
        <ul className="mt-3 space-y-2.5 text-sm text-[#31466d]">
          <li>Artisans verifies et qualifies</li>
          <li>Assurance travaux incluse</li>
          <li>Service client 7j/7</li>
        </ul>
      </section>
    </aside>
  );
}
