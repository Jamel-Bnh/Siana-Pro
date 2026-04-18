import { AlertCircle, CheckCircle2, Info, type LucideIcon, XCircle } from "lucide-react";

import { statusToClasses, statusToLabel, type VerificationStatus } from "./verificationB3.helpers";

type VerificationNavbarProps = {
  status: VerificationStatus;
};

const statusIconMap: Record<VerificationStatus, LucideIcon> = {
  approved: CheckCircle2,
  pending: Info,
  rejected: XCircle,
  unknown: AlertCircle,
};

export default function VerificationNavbar({ status }: VerificationNavbarProps) {
  const HeaderIcon = statusIconMap[status];

  return (
    <header className="mb-6 rounded-3xl border border-[#d7e2f2] bg-white px-5 py-5 sm:px-7">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#2f63d5]">Verification metier</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#0f172a] sm:text-4xl">Verification B3</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4b5565]">
            Importez votre document B3 pour confirmer votre identite professionnelle et conserver un badge artisan fiable sur
            la plateforme.
          </p>
        </div>

        <div className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold ${statusToClasses(status)}`}>
          <HeaderIcon className="h-4 w-4" />
          {statusToLabel(status)}
        </div>
      </div>
    </header>
  );
}
