import type { ReviewStatus } from "./useMesAvis";

export function formatDateShort(unix: number) {
  if (!unix) {
    return "-";
  }

  return new Date(unix * 1000).toLocaleDateString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

export function formatMonthYear(unix: number) {
  if (!unix) {
    return "Date inconnue";
  }

  return new Date(unix * 1000).toLocaleDateString("fr-FR", {
    month: "long",
    year: "numeric",
  });
}

export function statusLabel(status: ReviewStatus) {
  if (status === "approved") {
    return "Publie";
  }

  if (status === "rejected") {
    return "Refuse";
  }

  return "En attente";
}

export function statusBadgeClass(status: ReviewStatus) {
  if (status === "approved") {
    return "bg-[#e8f7ee] text-[#1d9254]";
  }

  if (status === "rejected") {
    return "bg-[#fdecec] text-[#cb2f2f]";
  }

  return "bg-[#fff2e3] text-[#dc7a18]";
}

export function firstLetter(value: string) {
  const trimmed = value.trim();
  if (!trimmed) {
    return "A";
  }

  return trimmed.slice(0, 1).toUpperCase();
}