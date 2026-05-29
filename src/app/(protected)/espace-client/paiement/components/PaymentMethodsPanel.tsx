"use client";

import { CreditCard, Lock, PencilLine, Trash2 } from "lucide-react";

import type { SavedPaymentMethod } from "@/types/billing";

type PaymentMethodsPanelProps = {
  methods: SavedPaymentMethod[];
  saving: boolean;
  onEdit: (method: SavedPaymentMethod) => void;
  onDelete: (methodId: number) => void;
  onMakeDefault: (methodId: number) => void;
};

function cardSubtitle(method: SavedPaymentMethod) {
  if (method.type === "wallet") {
    return `Connecte: ${method.wallet_email || method.wallet_phone || "-"}`;
  }

  const month = method.exp_month?.trim();
  const year = method.exp_year?.trim();

  if (!month || !year) {
    return "Expiration non renseignee";
  }

  return `Expire le ${month}/${year}`;
}

function cardTitle(method: SavedPaymentMethod) {
  if (method.type === "wallet") {
    return method.label || `Portefeuille ${method.provider || "wallet"}`;
  }

  const provider = method.provider || "Carte";
  const last4 = method.last4 || "----";
  return `${provider} se terminant par ${last4}`;
}

function providerBadgeLabel(method: SavedPaymentMethod) {
  const raw = (
    method.provider ||
    method.label ||
    (method.type === "wallet" ? "Wallet" : "Card")
  ).trim();
  if (!raw) {
    return method.type === "wallet" ? "WAL" : "CARD";
  }

  return raw.slice(0, 8);
}

export default function PaymentMethodsPanel({
  methods,
  saving,
  onEdit,
  onDelete,
  onMakeDefault,
}: PaymentMethodsPanelProps) {
  return (
    <section className="overflow-hidden rounded-2xl border border-[#d3dce9] bg-white shadow-[0_10px_28px_rgba(15,23,42,0.05)]">
      <div className="flex flex-col gap-3 border-b border-[#e6ecf5] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex min-w-0 items-start gap-2 text-[#121926] sm:items-center">
          <CreditCard className="mt-1 h-5 w-5 shrink-0 text-[#1e5fd4] sm:mt-0" />
          <h2 className="min-w-0 break-words text-[20px] font-semibold leading-tight sm:text-[24px] lg:text-[31px]">
            Methodes de paiement enregistrees
          </h2>
        </div>

        <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[#ccead2] bg-[#ecfdf3] px-2.5 py-1 text-xs font-medium text-[#16a34a] mt-2 sm:mt-0">
          <Lock className="h-3.5 w-3.5" />
          Securise
        </div>
      </div>

      <div>
        {methods.length === 0 ? (
          <div className="px-4 py-8 text-center sm:px-5">
            <p className="text-base font-semibold text-[#1f2937]">
              Aucun moyen de paiement enregistre
            </p>
            <p className="mt-2 text-sm text-[#667085]">
              Ajoutez une carte bancaire ou un wallet pour payer plus vite vos
              prochaines reservations.
            </p>
          </div>
        ) : (
          methods.map((method) => {
            return (
              <article
                key={method.id}
                className="min-w-0 border-t border-[#e6ecf5] px-4 py-4 first:border-t-0 sm:px-5"
              >
                <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                  <div className="flex min-w-0 items-start gap-3 sm:gap-4">
                    <span
                      className={`inline-flex h-11 min-w-[60px] shrink-0 items-center justify-center rounded-xl border px-2 text-sm font-bold uppercase tracking-[0.03em] ${
                        method.type === "wallet"
                          ? "border-[#d8d1ff] bg-[linear-gradient(135deg,#8b76ff_0%,#6ea4ff_100%)] text-white"
                          : "border-[#d7e2fb] bg-[#f5f8ff] text-[#2657b8]"
                      }`}
                    >
                      {providerBadgeLabel(method)}
                    </span>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                        <p
                          title={cardTitle(method)}
                          className="min-w-0 truncate text-[16px] font-semibold text-[#111827] sm:text-[17px]"
                        >
                          {cardTitle(method)}
                        </p>
                        {method.is_default ? (
                          <span className="rounded-full bg-[#e7efff] px-2 py-0.5 text-[11px] font-bold text-[#1d5fd4]">
                            Par defaut
                          </span>
                        ) : null}
                      </div>
                      <p
                        title={cardSubtitle(method)}
                        className="mt-1 truncate text-sm text-[#5f739b] max-w-[220px] sm:max-w-[300px] md:max-w-none"
                      >
                        {cardSubtitle(method)}
                      </p>
                    </div>
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-end gap-2 md:w-auto md:flex-nowrap mt-2 md:mt-0">
                    {!method.is_default ? (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => onMakeDefault(method.id)}
                        className="rounded-lg border border-[#d0d8e7] px-3 py-1.5 text-xs font-semibold text-[#385792] hover:bg-[#f3f6fc] disabled:opacity-60"
                      >
                        Definir par defaut
                      </button>
                    ) : null}
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => onEdit(method)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#d0d8e7] text-[#496188] hover:bg-[#f3f6fc] disabled:opacity-60"
                      aria-label="Modifier la methode"
                    >
                      <PencilLine className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => onDelete(method.id)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#ffd5d2] text-[#d64f45] hover:bg-[#fff4f3] disabled:opacity-60"
                      aria-label="Supprimer la methode"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
}
