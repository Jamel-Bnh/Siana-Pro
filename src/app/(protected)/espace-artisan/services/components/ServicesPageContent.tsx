"use client";

import { usePartnerServices } from "../hooks/services";
import { toast } from "sonner";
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
    addSkill,
    toggleSkill,
    addZone,
    removeZone,
    save,
  } = usePartnerServices();

  if (feedback) toast.success(feedback);
  if (error) toast.error(error);

  if (loading) {
    return (
      <section className="rounded-[30px] bg-[#f3f6fb] p-6">
        <div className="h-16 w-72 rounded-xl bg-white" />
        <div className="mt-4 h-48 rounded-xl bg-white" />
        <div className="mt-4 h-48 rounded-xl bg-white" />
      </section>
    );
  }

  return (
    <section className="rounded-[30px] bg-[#f3f6fb] p-6">
      <ServicesNavbar saving={saving} onSave={() => void save()} />

      {/* Feedback and error messages now shown via toast */}

      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_300px]">
        <ServicesContainer
          categories={categories}
          form={form}
          updateField={updateField}
          addSkill={addSkill}
          toggleSkill={toggleSkill}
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
