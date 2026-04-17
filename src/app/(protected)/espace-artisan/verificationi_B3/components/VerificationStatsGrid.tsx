import { Loader2 } from "lucide-react";

import type { VerificationStatus } from "./verificationB3.helpers";

type VerificationStatsGridProps = {
  status: VerificationStatus;
  loading: boolean;
};

export default function VerificationStatsGrid({ status, loading }: VerificationStatsGridProps) {
  const pendingCount = status === "pending" ? "1" : "0";
  const approvedValue = status === "approved" ? "Valide" : "0";
  const rejectedCount = status === "rejected" ? "1" : "0";

  return (
    <div className="grid gap-4 sm:grid-cols-3">
      <article className="rounded-2xl border border-[#fde68a] bg-[#fffbeb] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#b45309]">En attente</p>
        <p className="mt-3 text-2xl font-bold text-[#1f2937]">{loading ? "..." : pendingCount}</p>
        <p className="mt-1 text-xs text-[#a16207]">Dossiers en cours de validation</p>
      </article>

      <article className="rounded-2xl border border-[#bbf7d0] bg-[#f0fdf4] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#15803d]">Verifie</p>
        <p className="mt-3 text-2xl font-bold text-[#14532d]">{loading ? <Loader2 className="h-6 w-6 animate-spin" /> : approvedValue}</p>
        <p className="mt-1 text-xs text-[#15803d]">Etat de votre dossier actuel</p>
      </article>

      <article className="rounded-2xl border border-[#fecdd3] bg-[#fff1f2] p-4">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#be123c]">Rejete</p>
        <p className="mt-3 text-2xl font-bold text-[#9f1239]">{loading ? "..." : rejectedCount}</p>
        <p className="mt-1 text-xs text-[#be123c]">Dossiers necessitant correction</p>
      </article>
    </div>
  );
}
