"use client";

import { useMemo, useState } from "react";
import { BadgeDollarSign, CreditCard, Download, ReceiptText, Wallet } from "lucide-react";

import { describePaymentMethod } from "@/lib/payment-methods";
import type { SavedPaymentMethod } from "@/types/billing";
import FacturesTable from "./FacturesTable";
import PaymentMethodModal from "./PaymentMethodModal";
import PaymentMethodsPanel from "./PaymentMethodsPanel";
import { usePaiement, type PaymentMethodFormValues } from "../hooks/usePaiement";

function formatAmount(amount: number) {
  return Math.round(amount).toLocaleString("fr-TN");
}

export default function PaiementPageContent() {
  const {
    loading,
    error,
    savingMethod,
    draftFilters,
    page,
    total,
    totalPages,
    rows,
    summary,
    paymentMethods,
    defaultPaymentMethod,
    visibleStart,
    visibleEnd,
    applyFilters,
    updateSearch,
    updateDateFrom,
    updateDateTo,
    changePage,
    createPaymentMethod,
    updatePaymentMethod,
    deletePaymentMethod,
    makeDefaultPaymentMethod,
    exportCsv,
    printStatement,
  } = usePaiement();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingMethod, setEditingMethod] = useState<SavedPaymentMethod | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const totalMethods = paymentMethods.length;
  const walletCount = useMemo(
    () => paymentMethods.filter((method) => method.type === "wallet").length,
    [paymentMethods],
  );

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

  return (
    <section className="mx-auto min-h-[72vh] w-full max-w-7xl px-4 py-4 lg:px-6">
      {feedback ? (
        <div className="mb-4 rounded-2xl bg-[#101828] px-4 py-3 text-sm text-white">
          {feedback}
        </div>
      ) : null}

      <div className="mb-6 flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div>
          <h1 className="text-[34px] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#163a85] md:text-[48px]">
            Paiement &amp; Facturation
          </h1>
          <p className="mt-2 max-w-2xl text-[15px] text-[#5f739b]">
            Enregistrez vos cartes ou wallets, puis retrouvez l&apos;historique complet de vos
            paiements et devis regles.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingMethod(null);
            setModalOpen(true);
          }}
          className="inline-flex h-12 items-center justify-center rounded-2xl bg-[#1d4ed8] px-5 text-sm font-semibold text-white hover:bg-[#163fb3]"
        >
          Ajouter un moyen de paiement
        </button>
      </div>

      {error ? (
        <div className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[1.5fr_1fr]">
        <PaymentMethodsPanel
          methods={paymentMethods}
          saving={savingMethod}
          onAdd={() => {
            setEditingMethod(null);
            setModalOpen(true);
          }}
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

        <div className="grid gap-5">
          <article className="rounded-[28px] bg-[linear-gradient(135deg,#1549c8_0%,#2858d8_55%,#3a71ef_100%)] p-5 text-white shadow-[0_18px_40px_rgba(29,78,216,0.35)]">
            <p className="text-sm font-medium text-white/85">Methode par defaut</p>
            <p className="mt-3 text-3xl font-bold">
              {defaultPaymentMethod?.provider || "Aucune"}
            </p>
            <p className="mt-2 text-sm text-white/80">
              {defaultPaymentMethod
                ? describePaymentMethod(defaultPaymentMethod)
                : "Ajoutez une methode pour l'utiliser lors de vos paiements."}
            </p>
          </article>

          <article className="rounded-[28px] border border-[#dce4f2] bg-white p-5 shadow-[0_12px_35px_rgba(15,23,42,0.06)]">
            <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-1">
              <div className="rounded-3xl bg-[#eff4ff] p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#1d4ed8]">
                    <CreditCard className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#4b5c7c]">Methodes</p>
                    <p className="text-2xl font-bold text-[#101828]">{totalMethods}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-[#fff5ea] p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#f97316]">
                    <Wallet className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#4b5c7c]">Wallets lies</p>
                    <p className="text-2xl font-bold text-[#101828]">{walletCount}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-3xl bg-[#edf8f0] p-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white text-[#16a34a]">
                    <BadgeDollarSign className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-medium text-[#4b5c7c]">Total paye</p>
                    <p className="text-2xl font-bold text-[#101828]">
                      {formatAmount(summary?.total_paid_amount ?? 0)} TND
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-3xl border border-[#e4e7ec] p-4">
                <p className="text-sm font-medium text-[#667085]">Factures payees</p>
                <p className="mt-2 text-3xl font-bold text-[#101828]">
                  {summary?.paid_invoice_count ?? 0}
                </p>
              </div>
              <div className="rounded-3xl border border-[#e4e7ec] p-4">
                <p className="text-sm font-medium text-[#667085]">Total documents</p>
                <p className="mt-2 text-3xl font-bold text-[#101828]">
                  {summary?.invoice_count ?? 0}
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={exportCsv}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#d0d5dd] px-5 text-sm font-semibold text-[#344054] hover:bg-[#f8fafc]"
              >
                <Download className="h-4 w-4" />
                Exporter CSV
              </button>
              <button
                type="button"
                onClick={printStatement}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-2xl border border-[#d0d5dd] px-5 text-sm font-semibold text-[#344054] hover:bg-[#f8fafc]"
              >
                <ReceiptText className="h-4 w-4" />
                Releve PDF
              </button>
            </div>
          </article>
        </div>
      </div>

      <div className="mt-5">
        <FacturesTable
          loading={loading}
          rows={rows}
          draftFilters={draftFilters}
          page={page}
          total={total}
          totalPages={totalPages}
          visibleStart={visibleStart}
          visibleEnd={visibleEnd}
          onSearchChange={updateSearch}
          onDateFromChange={updateDateFrom}
          onDateToChange={updateDateTo}
          onApplyFilters={applyFilters}
          onChangePage={changePage}
          onPrint={printStatement}
        />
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
