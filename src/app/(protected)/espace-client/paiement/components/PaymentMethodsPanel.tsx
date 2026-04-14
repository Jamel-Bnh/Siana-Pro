"use client";

import { CreditCard, PencilLine, ShieldCheck, Trash2, Wallet } from "lucide-react";

import { describePaymentMethod } from "@/lib/payment-methods";
import type { SavedPaymentMethod } from "@/types/billing";

type PaymentMethodsPanelProps = {
  methods: SavedPaymentMethod[];
  saving: boolean;
  onAdd: () => void;
  onEdit: (method: SavedPaymentMethod) => void;
  onDelete: (methodId: number) => void;
  onMakeDefault: (methodId: number) => void;
};

export default function PaymentMethodsPanel({
  methods,
  saving,
  onAdd,
  onEdit,
  onDelete,
  onMakeDefault,
}: PaymentMethodsPanelProps) {
  return (
    <section className="rounded-[28px] border border-[#dce4f2] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
      <div className="flex flex-col gap-3 border-b border-[#edf1f7] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-[#101828]">
            Methodes de paiement enregistrees
          </h2>
          <p className="mt-1 text-sm text-[#667085]">
            Choisissez votre carte ou votre wallet prefere pour regler vos services.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-[#edf6ed] px-3 py-1.5 text-xs font-semibold text-[#16a34a]">
          <ShieldCheck className="h-3.5 w-3.5" />
          Securise
        </div>
      </div>

      <div className="mt-5 space-y-3">
        {methods.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-[#d0d5dd] bg-[#f8fafc] px-5 py-8 text-center">
            <p className="text-base font-semibold text-[#1f2937]">
              Aucun moyen de paiement enregistre
            </p>
            <p className="mt-2 text-sm text-[#667085]">
              Ajoutez une carte bancaire ou un wallet pour payer plus vite vos prochaines reservations.
            </p>
          </div>
        ) : (
          methods.map((method) => {
            const Icon = method.type === "wallet" ? Wallet : CreditCard;

            return (
              <article
                key={method.id}
                className="rounded-3xl border border-[#e4e7ec] px-5 py-4 transition-colors hover:border-[#c9d7f0]"
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-start gap-4">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${
                        method.type === "wallet"
                          ? "bg-[#eef5ff] text-[#2563eb]"
                          : "bg-[#fff4ea] text-[#f97316]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-base font-semibold text-[#101828]">
                          {method.provider || method.label}
                        </p>
                        {method.is_default ? (
                          <span className="rounded-full bg-[#e9efff] px-2.5 py-1 text-[11px] font-semibold text-[#1d4ed8]">
                            Par defaut
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-sm text-[#667085]">{describePaymentMethod(method)}</p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {!method.is_default ? (
                      <button
                        type="button"
                        disabled={saving}
                        onClick={() => onMakeDefault(method.id)}
                        className="rounded-full border border-[#d0d5dd] px-4 py-2 text-sm font-medium text-[#344054] hover:bg-[#f8fafc] disabled:opacity-60"
                      >
                        Definir par defaut
                      </button>
                    ) : null}
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => onEdit(method)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#d0d5dd] px-4 py-2 text-sm font-medium text-[#344054] hover:bg-[#f8fafc] disabled:opacity-60"
                    >
                      <PencilLine className="h-4 w-4" />
                      Modifier
                    </button>
                    <button
                      type="button"
                      disabled={saving}
                      onClick={() => onDelete(method.id)}
                      className="inline-flex items-center gap-2 rounded-full border border-[#fecaca] px-4 py-2 text-sm font-medium text-[#dc2626] hover:bg-[#fff1f2] disabled:opacity-60"
                    >
                      <Trash2 className="h-4 w-4" />
                      Supprimer
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      <button
        type="button"
        onClick={onAdd}
        className="mt-5 inline-flex h-12 items-center justify-center rounded-2xl bg-[#1d4ed8] px-5 text-sm font-semibold text-white hover:bg-[#163fb3]"
      >
        Ajouter un moyen de paiement
      </button>
    </section>
  );
}
