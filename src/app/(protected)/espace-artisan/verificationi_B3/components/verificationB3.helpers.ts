export type VerificationStatus = "pending" | "approved" | "rejected" | "unknown";

export function statusToLabel(status: VerificationStatus) {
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

export function statusToClasses(status: VerificationStatus) {
  if (status === "approved") {
    return "border-emerald-200 bg-emerald-50 text-emerald-700";
  }

  if (status === "pending") {
    return "border-amber-200 bg-amber-50 text-amber-700";
  }

  if (status === "rejected") {
    return "border-rose-200 bg-rose-50 text-rose-700";
  }

  return "border-slate-200 bg-slate-100 text-slate-600";
}

export function toHumanFileSize(size: number) {
  if (size < 1024) {
    return `${size} B`;
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`;
  }

  return `${(size / (1024 * 1024)).toFixed(1)} MB`;
}
