"use client";

import { usePartnerServices } from "../hooks/usePartnerServices";
import ServicesContainer from "./ServicesContainer";
import ServicesNavbar from "./ServicesNavbar";
import ServicesSidebar from "./ServicesSidebar";

export default function ServicesPageContent() {
  const {
    categories,
    form,
    loading,
    saving,
    error,
    feedback,
    hourlyAmount,
    updateField,
    addZone,
    removeZone,
    save,
  } = usePartnerServices();

  if (loading) {
    return (
      <section className="rounded-[28px] bg-[#f4f7fd] p-6">
        <div className="h-10 w-64 rounded-xl bg-white" />
        <div className="mt-4 h-32 rounded-xl bg-white" />
        <div className="mt-4 h-32 rounded-xl bg-white" />
      </section>
    );
  }

  return (
    <section className="rounded-[28px] bg-[#f4f7fd] p-6">
      <ServicesNavbar saving={saving} onSave={() => void save()} />

      {feedback ? (
        <div className="mb-4 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">{feedback}</div>
      ) : null}

      {error ? (
        <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      ) : null}

      <div className="grid gap-5 xl:grid-cols-[2fr_1fr]">
        <ServicesContainer
          categories={categories}
          form={form}
          updateField={updateField}
          addZone={addZone}
          removeZone={removeZone}
        />

        <ServicesSidebar
          form={form}
          hourlyAmount={hourlyAmount}
          updateField={updateField}
        />
      </div>
    </section>
  );
}
