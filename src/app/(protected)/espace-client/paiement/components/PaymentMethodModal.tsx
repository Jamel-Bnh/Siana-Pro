"use client";

import { useState } from "react";
import { X } from "lucide-react";

import type { SavedPaymentMethod } from "@/types/billing";
import type { PaymentMethodFormValues } from "../hooks/usePaiement";

type PaymentMethodModalProps = {
  open: boolean;
  saving: boolean;
  initialMethod?: SavedPaymentMethod | null;
  onClose: () => void;
  onSubmit: (values: PaymentMethodFormValues) => Promise<void>;
};

function toInitialValues(
  method?: SavedPaymentMethod | null,
): PaymentMethodFormValues {
  return {
    type: method?.type ?? "card",
    provider: method?.provider ?? "",
    label: method?.label ?? "",
    last4: method?.last4 ?? "",
    expMonth: method?.exp_month ?? "",
    expYear: method?.exp_year ?? "",
    walletEmail: method?.wallet_email ?? "",
    walletPhone: method?.wallet_phone ?? "",
    isDefault: method?.is_default ?? false,
  };
}

export default function PaymentMethodModal({
  open,
  saving,
  initialMethod = null,
  onClose,
  onSubmit,
}: PaymentMethodModalProps) {
  const [values, setValues] = useState<PaymentMethodFormValues>(() =>
    toInitialValues(initialMethod),
  );
  const [error, setError] = useState<string | null>(null);

  if (!open) {
    return null;
  }

  const isWallet = values.type === "wallet";

  return (
    <div className="fixed inset-0 z-60 flex items-end justify-center bg-[#101828]/60 px-3 py-3 sm:items-center sm:px-4">
      <div className="max-h-[calc(100dvh-1.5rem)] w-full max-w-xl overflow-y-auto rounded-[24px] bg-white p-4 shadow-[0_30px_80px_rgba(15,23,42,0.25)] sm:max-h-[calc(100dvh-2rem)] sm:rounded-[28px] sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold leading-tight text-[#101828] sm:text-2xl">
              {initialMethod
                ? "Modifier le moyen de paiement"
                : "Ajouter un moyen de paiement"}
            </h2>
            <p className="mt-1 text-sm text-[#667085]">
              Enregistrez une carte bancaire ou un portefeuille pour accelerer
              vos paiements.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#e4e7ec] text-[#667085] hover:bg-[#f8fafc]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          className="mt-6 space-y-4"
          onSubmit={(event) => {
            event.preventDefault();

            if (isWallet) {
              if (!values.walletEmail.trim() && !values.walletPhone.trim()) {
                setError(
                  "Ajoutez au moins un email ou un numero de telephone pour le wallet.",
                );
                return;
              }
            } else if (values.last4.trim().length !== 4) {
              setError("Les 4 derniers chiffres de la carte sont requis.");
              return;
            }

            setError(null);
            void onSubmit(values);
          }}
        >
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setValues((prev) => ({ ...prev, type: "card" }))}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
                !isWallet
                  ? "border-[#1d4ed8] bg-[#eef4ff] text-[#1d4ed8]"
                  : "border-[#d0d5dd] text-[#475467]"
              }`}
            >
              Carte bancaire
            </button>
            <button
              type="button"
              onClick={() => setValues((prev) => ({ ...prev, type: "wallet" }))}
              className={`rounded-2xl border px-4 py-3 text-sm font-semibold ${
                isWallet
                  ? "border-[#1d4ed8] bg-[#eef4ff] text-[#1d4ed8]"
                  : "border-[#d0d5dd] text-[#475467]"
              }`}
            >
              Wallet
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Fournisseur
              </span>
              <input
                value={values.provider}
                onChange={(event) =>
                  setValues((prev) => ({
                    ...prev,
                    provider: event.target.value,
                  }))
                }
                placeholder={isWallet ? "Flouci" : "Visa"}
                className="h-12 w-full rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
              />
            </label>

            <label className="space-y-1.5">
              <span className="text-sm font-medium text-[#344054]">
                Libelle
              </span>
              <input
                value={values.label}
                onChange={(event) =>
                  setValues((prev) => ({ ...prev, label: event.target.value }))
                }
                placeholder={
                  isWallet ? "Portefeuille principal" : "Carte principale"
                }
                className="h-12 w-full rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
              />
            </label>
          </div>

          {isWallet ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-1.5">
                <span className="text-sm font-medium text-[#344054]">
                  Email wallet
                </span>
                <input
                  value={values.walletEmail}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      walletEmail: event.target.value,
                    }))
                  }
                  placeholder="client@email.com"
                  className="h-12 w-full rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-[#344054]">
                  Telephone wallet
                </span>
                <input
                  value={values.walletPhone}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      walletPhone: event.target.value,
                    }))
                  }
                  placeholder="+216 00 000 000"
                  className="h-12 w-full rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
                />
              </label>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-[1fr_120px_120px]">
              <label className="space-y-1.5">
                <span className="text-sm font-medium text-[#344054]">
                  4 derniers chiffres
                </span>
                <input
                  value={values.last4}
                  maxLength={4}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      last4: event.target.value.replace(/\D/g, ""),
                    }))
                  }
                  placeholder="4242"
                  className="h-12 w-full rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-[#344054]">Mois</span>
                <input
                  value={values.expMonth}
                  maxLength={2}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      expMonth: event.target.value.replace(/\D/g, ""),
                    }))
                  }
                  placeholder="12"
                  className="h-12 w-full rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
                />
              </label>

              <label className="space-y-1.5">
                <span className="text-sm font-medium text-[#344054]">
                  Annee
                </span>
                <input
                  value={values.expYear}
                  maxLength={4}
                  onChange={(event) =>
                    setValues((prev) => ({
                      ...prev,
                      expYear: event.target.value.replace(/\D/g, ""),
                    }))
                  }
                  placeholder="2028"
                  className="h-12 w-full rounded-2xl border border-[#d0d5dd] px-4 text-sm text-[#101828] outline-none focus:border-[#1d4ed8]"
                />
              </label>
            </div>
          )}

          <label className="flex items-center gap-3 rounded-2xl border border-[#e4e7ec] bg-[#f8fafc] px-4 py-3 text-sm text-[#344054]">
            <input
              type="checkbox"
              checked={values.isDefault}
              onChange={(event) =>
                setValues((prev) => ({
                  ...prev,
                  isDefault: event.target.checked,
                }))
              }
              className="h-4 w-4 rounded border-[#cbd5e1]"
            />
            Definir comme methode par defaut
          </label>

          {error ? <p className="text-sm text-[#d92d20]">{error}</p> : null}

          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="h-12 rounded-2xl border border-[#d0d5dd] px-5 text-sm font-medium text-[#475467] hover:bg-[#f8fafc] sm:w-auto"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={saving}
              className="h-12 rounded-2xl bg-[#1d4ed8] px-5 text-sm font-semibold text-white hover:bg-[#163fb3] disabled:opacity-60 sm:w-auto"
            >
              {saving
                ? "Enregistrement..."
                : initialMethod
                  ? "Mettre a jour"
                  : "Ajouter"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
