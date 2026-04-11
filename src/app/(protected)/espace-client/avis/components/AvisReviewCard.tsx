import { Pencil, Star, Trash2 } from "lucide-react";

import type { PublicArtisan } from "@/types/public-services";

import type { MyReview } from "../hooks/useMesAvis";
import {
  firstLetter,
  formatDateShort,
  formatMonthYear,
  statusBadgeClass,
  statusLabel,
} from "../hooks/avis-format";

type AvisReviewCardProps = {
  review: MyReview;
  artisan?: PublicArtisan;
  busy: boolean;
  onEdit: (review: MyReview) => void;
  onDelete: (review: MyReview) => void;
};

export default function AvisReviewCard({
  review,
  artisan,
  busy,
  onEdit,
  onDelete,
}: AvisReviewCardProps) {
  const partnerName =
    artisan?.name || review.partner?.username || `Artisan #${review.partner_id}`;
  const serviceLabel = artisan?.specialty || "Service realise";
  const avatar = artisan?.avatar;

  return (
    <article className="rounded-3xl border border-[#cfdaee] bg-white px-5 py-4 shadow-[0_1px_5px_rgba(15,23,40,0.08)]">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 gap-4">
          <div className="h-21 w-21 overflow-hidden rounded-2xl bg-[#dde7fc]">
            {avatar ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={avatar}
                alt={partnerName}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="inline-flex h-full w-full items-center justify-center text-2xl font-black text-[#3c5f98]">
                {firstLetter(partnerName)}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <h3 className="truncate text-[33px] font-bold leading-9 text-[#1c2f57]">
              {partnerName}
            </h3>
            <p className="text-[16px] text-[#6079a8]">
              {serviceLabel} • {formatMonthYear(review.created_at)}
            </p>
            <p className="mt-3 text-[21px] leading-8 text-[#385b99]">
              &quot;{review.comment?.trim() || "Aucun commentaire specifique."}&quot;
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 text-[#ef8f24]">
          {Array.from({ length: 5 }).map((_, index) => (
            <Star
              key={`review-${review.id}-star-${index}`}
              className={`h-5 w-5 ${index < review.rating ? "fill-current" : "fill-transparent"}`}
            />
          ))}
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e8eef9] pt-3">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => onEdit(review)}
            disabled={busy}
            className="inline-flex items-center gap-1 text-[16px] font-semibold text-[#1f59d0] transition-colors hover:text-[#1848a5] disabled:cursor-wait disabled:opacity-50"
          >
            <Pencil className="h-4 w-4" />
            Modifier
          </button>

          <button
            type="button"
            onClick={() => onDelete(review)}
            disabled={busy}
            className="inline-flex items-center gap-1 text-[16px] font-semibold text-[#d93030] transition-colors hover:text-[#b22222] disabled:cursor-wait disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            Supprimer
          </button>
        </div>

        <div className="flex items-center gap-3 text-[13px] font-medium text-[#7f92b3]">
          <span
            className={`rounded-full px-3 py-1 text-[12px] font-bold ${statusBadgeClass(review.status)}`}
          >
            {statusLabel(review.status)}
          </span>
          <span>Publie le {formatDateShort(review.created_at)}</span>
        </div>
      </div>
    </article>
  );
}
