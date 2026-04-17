"use client";

import VerificationHeader from "./VerificationHeader";
import { useVerificationB3 } from "../hooks/useVerificationB3";
import VerificationStatusCard from "./VerificationStatusCard";

function statusToLabel(status: "pending" | "approved" | "rejected" | "unknown") {
  if (status === "approved") {
    return "Verifie";
  }

  if (status === "pending") {
    return "En attente";
  }

  if (status === "rejected") {
    return "Rejete";
  }

  return "Non renseigne";
}

export default function VerificationB3PageContent() {
  const { status, loading, error } = useVerificationB3();

  return (
    <section className="min-h-[calc(100dvh-80px)] bg-[#edf1f8] px-6 py-6">
      <div className="mx-auto w-full max-w-[1200px] rounded-[28px] bg-[#f4f7fd] p-6">
        <VerificationHeader statusLabel={statusToLabel(status)} />

        {error ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
        ) : null}

        {loading ? (
          <div className="h-52 rounded-2xl bg-white" />
        ) : (
          <VerificationStatusCard statusLabel={statusToLabel(status)} />
        )}
      </div>
    </section>
  );
}
