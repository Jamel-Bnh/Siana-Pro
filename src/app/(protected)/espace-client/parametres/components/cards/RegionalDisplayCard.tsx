import { ChevronDown } from "lucide-react";

import {
  CURRENCY_OPTIONS,
  DEFAULT_LANGUAGE,
  LANGUAGE_OPTIONS,
  TIMEZONE_OPTIONS,
} from "../../constants";

type RegionalDisplayCardProps = {
  currency: string;
  timezone: string;
  onCurrencyChange: (value: string) => void;
  onTimezoneChange: (value: string) => void;
  onSave: () => void | Promise<void>;
  saving: boolean;
};

export default function RegionalDisplayCard({
  currency,
  timezone,
  onCurrencyChange,
  onTimezoneChange,
  onSave,
  saving,
}: RegionalDisplayCardProps) {
  return (
    <article className="rounded-xl border border-[#dbe5f6] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.04)]">
      <h2 className="text-xl font-bold leading-tight text-[#101828]">
        Regional & Affichage
      </h2>

      <div className="mt-3 space-y-3">
        <div>
          <p className="mb-1.5 text-[12px] font-semibold text-[#445b86]">
            Langue de l&apos;interface
          </p>
          <label className="relative block">
            <select
              value={DEFAULT_LANGUAGE}
              disabled
              className="h-10 w-full appearance-none rounded-lg border border-[#d4e0f3] bg-[#f5f8ff] px-3 pr-9 text-[13px] text-[#394d76] opacity-70 outline-none"
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8aa3cf]" />
          </label>
        </div>

        <div>
          <p className="mb-1.5 text-[12px] font-semibold text-[#445b86]">
            Devise preferee
          </p>
          <label className="relative block">
            <select
              value={currency}
              onChange={(event) => onCurrencyChange(event.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#d4e0f3] bg-[#f5f8ff] px-3 pr-9 text-[13px] text-[#394d76] outline-none"
            >
              {CURRENCY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8aa3cf]" />
          </label>
        </div>

        <div>
          <p className="mb-1.5 text-[12px] font-semibold text-[#445b86]">
            Fuseau horaire
          </p>
          <label className="relative block">
            <select
              value={timezone}
              onChange={(event) => onTimezoneChange(event.target.value)}
              className="h-10 w-full appearance-none rounded-lg border border-[#d4e0f3] bg-[#f5f8ff] px-3 pr-9 text-[13px] text-[#394d76] outline-none"
            >
              {TIMEZONE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8aa3cf]" />
          </label>
        </div>
      </div>

      <button
        type="button"
        onClick={() => {
          void onSave();
        }}
        disabled={saving}
        className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#1c5fd4] text-[15px] font-semibold text-white transition-colors hover:bg-[#184fb2] disabled:cursor-wait disabled:opacity-70"
      >
        {saving ? "Synchronisation..." : "Enregistrer les reglages"}
      </button>
    </article>
  );
}
