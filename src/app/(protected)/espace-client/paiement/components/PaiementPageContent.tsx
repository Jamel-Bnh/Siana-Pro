"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, LifeBuoy, Plus, Tag } from "lucide-react";

import type { SavedPaymentMethod } from "@/types/billing";
import FacturesTable from "./FacturesTable";
import PaymentMethodModal from "./PaymentMethodModal";
import PaymentMethodsPanel from "./PaymentMethodsPanel";
import {
  usePaiement,
  type PaymentMethodFormValues,
} from "../hooks/usePaiement";

export default function PaiementPageContent() {
  const {
    loading,
    error,
    savingMethod,
    page,
    totalPages,
    rows,
    summary,
    paymentMethods,
    changePage,
    createPaymentMethod,
    updatePaymentMethod,
    deletePaymentMethod,
    makeDefaultPaymentMethod,
    exportCsv,
  } = usePaiement();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMethod, setEditingMethod] = useState<SavedPaymentMethod | null>(
    null,
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [promoCode, setPromoCode] = useState("");

  const walletBalance = useMemo(() => {
    const amount = summary?.siana_club_savings ?? 0;
    return `${Number(amount).toLocaleString("fr-TN", {
      minimumFractionDigits: 3,
      maximumFractionDigits: 3,
    })} TND`;
  }, [summary?.siana_club_savings]);

  const hasMoreTransactions = totalPages > 1 && page < totalPages;

  async function handleSubmit(values: PaymentMethodFormValues) {
    try {
      if (editingMethod) {
        await updatePaymentMethod(editingMethod.id, values);
        setFeedback("Methode de paiement mise a jour.");
      } else {
        await createPaymentMethod(values);
        setFeedback("Methode de paiement ajoutee.");
      }
      setModalOpen(false);
      setEditingMethod(null);
    } catch (submitError) {
      setFeedback(
        submitError instanceof Error
          ? submitError.message
          : "Impossible d'enregistrer cette methode.",
      );
    }
  }

  function handlePromoApply() {
    if (!promoCode.trim()) {
      setFeedback("Ajoutez un code promo avant d'appliquer.");
      return;
    }

    setFeedback(
      "Code promo enregistre. Il sera applique a votre prochaine facture.",
    );
  }

  return (
    <section className="mx-auto min-h-[72vh] w-full max-w-7xl px-2 py-3 sm:px-4 lg:px-6">
      {feedback ? (
        <div className="mb-4 rounded-2xl bg-[#111827] px-4 py-3 text-sm text-white">
          {feedback}
        </div>
      ) : null}

      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h1 className="text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#111827] md:text-[50px]">
            Paiement &amp; Facturation
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] leading-7 text-[#4b679b]">
            Gerez vos methodes de paiement securisees et consultez
            l&apos;historique de vos factures pour vos services de maintenance.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingMethod(null);
            setModalOpen(true);
          }}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#1d5fd4] px-5 text-sm font-semibold text-white shadow-[0_6px_16px_rgba(29,95,212,0.28)] hover:bg-[#1a57c2]"
        >
          <Plus className="h-4 w-4" />
          Ajouter une carte
        </button>
      </div>

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      ) : null}

      <div className="grid gap-6 xl:grid-cols-[1.9fr_0.9fr]">
        <div className="space-y-6">
          <PaymentMethodsPanel
            methods={paymentMethods}
            saving={savingMethod}
            onEdit={(method) => {
              setEditingMethod(method);
              setModalOpen(true);
            }}
            onDelete={(methodId) => {
              void deletePaymentMethod(methodId)
                .then(() => setFeedback("Methode de paiement supprimee."))
                .catch((deleteError) => {
                  setFeedback(
                    deleteError instanceof Error
                      ? deleteError.message
                      : "Suppression impossible.",
                  );
                });
            }}
            onMakeDefault={(methodId) => {
              void makeDefaultPaymentMethod(methodId)
                .then(() => setFeedback("Methode definie par defaut."))
                .catch((defaultError) => {
                  setFeedback(
                    defaultError instanceof Error
                      ? defaultError.message
                      : "Mise a jour impossible.",
                  );
                });
            }}
          />

          <FacturesTable
            loading={loading}
            rows={rows}
            page={page}
            totalPages={totalPages}
            onChangePage={changePage}
            onExport={exportCsv}
          />
        </div>

        <div className="space-y-5">
          <article className="rounded-2xl bg-[linear-gradient(130deg,#1f63d8_0%,#2152bd_100%)] p-5 text-white shadow-[0_16px_35px_rgba(24,76,190,0.34)]">
            <p className="text-[18px] font-medium text-white/88">
              Solde Siana Pro
            </p>
            <p className="mt-2 text-[46px] font-extrabold leading-[1.05] tracking-[-0.02em]">
              {walletBalance}
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-white/15 bg-white/14 text-sm font-semibold text-white hover:bg-white/20"
              >
                Recharger
              </button>
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-xl bg-white text-sm font-semibold text-[#1a4eb7] hover:bg-[#eef3ff]"
              >
                Retirer
              </button>
            </div>
          </article>

          <article className="rounded-2xl border border-[#dbe3f1] bg-white p-4 shadow-[0_10px_25px_rgba(15,23,42,0.05)]">
            <div className="flex items-center gap-2 text-[#7d58d8]">
              <Tag className="h-4 w-4" />
              <p className="text-[25px] font-semibold text-[#1f2937]">
                Code Promo
              </p>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <input
                value={promoCode}
                onChange={(event) => setPromoCode(event.target.value)}
                placeholder="Entrez votre code"
                className="h-11 w-full rounded-xl border border-[#d4dbe8] bg-[#f8f9fc] px-3 text-sm text-[#344054] outline-none focus:border-[#b7c4df]"
              />
              <button
                type="button"
                onClick={handlePromoApply}
                className="inline-flex h-11 items-center justify-center rounded-xl bg-[#141923] px-4 text-sm font-semibold text-white hover:bg-[#0f141d]"
              >
                Appliquer
              </button>
            </div>
          </article>

          <article className="rounded-2xl border border-[#cdddf7] bg-[#eaf2ff] p-4">
            <div className="flex gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#2152bd]">
                <LifeBuoy className="h-5 w-5" />
              </span>

              <div>
                <p className="text-lg font-semibold text-[#1a2f59]">
                  Besoin d&apos;aide ?
                </p>
                <p className="mt-1 text-sm leading-6 text-[#4f6ea7]">
                  Si vous avez des questions concernant une facture ou un
                  paiement, notre equipe est la pour vous aider.
                </p>
                <Link
                  href="/aide"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-[#1d5fd4]"
                >
                  Contacter le support
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {hasMoreTransactions ? (
            <button
              type="button"
              onClick={() => changePage(page + 1)}
              className="inline-flex h-10 items-center gap-1 text-sm font-semibold text-[#1d5fd4]"
            >
              Voir plus de transactions
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      <PaymentMethodModal
        key={editingMethod?.id ?? "new-method"}
        open={modalOpen}
        saving={savingMethod}
        initialMethod={editingMethod}
        onClose={() => {
          setModalOpen(false);
          setEditingMethod(null);
        }}
        onSubmit={handleSubmit}
      />
    </section>
  );
}
