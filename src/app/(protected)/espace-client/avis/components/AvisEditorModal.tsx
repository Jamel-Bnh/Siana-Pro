import { Star } from "lucide-react";

import type { PendingReview } from "../hooks/useMesAvis";
import type { EditorState } from "../hooks/ui-types";

type AvisEditorModalProps = {
  editor: EditorState;
  pendingReviews: PendingReview[];
  busyReviewId: string | null;
  busyPartnerId: number | null;
  onClose: () => void;
  onPartnerChange: (partnerId: number | null) => void;
  onRatingChange: (rating: number) => void;
  onCommentChange: (comment: string) => void;
  onSubmit: () => void;
};

export default function AvisEditorModal({
  editor,
  pendingReviews,
  busyReviewId,
  busyPartnerId,
  onClose,
  onPartnerChange,
  onRatingChange,
  onCommentChange,
  onSubmit,
}: AvisEditorModalProps) {
  const submitBusy =
    editor.mode === "create"
      ? busyPartnerId === editor.partnerId
      : busyReviewId === editor.reviewId;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0c1629]/55 px-4 py-6">
      <div className="w-full max-w-xl rounded-3xl bg-white p-6 shadow-2xl">
        <h3 className="text-2xl font-bold text-[#132749]">
          {editor.mode === "edit" ? "Modifier votre avis" : "Ajouter un nouvel avis"}
        </h3>

        <div className="mt-4 space-y-4">
          {editor.mode === "create" ? (
            <label className="block">
              <span className="mb-1 block text-sm font-semibold text-[#4d6288]">Artisan</span>
              <select
                value={editor.partnerId ?? ""}
                onChange={(event) =>
                  onPartnerChange(event.target.value ? Number(event.target.value) : null)
                }
                className="h-11 w-full rounded-xl border border-[#d6e0f2] px-3 text-sm text-[#20375f] outline-none focus:border-[#1f59cf]"
              >
                {!editor.partnerId ? <option value="">Selectionner un artisan</option> : null}
                {pendingReviews.map((item) => (
                  <option key={item.partnerId} value={item.partnerId}>
                    {item.partnerName}
                  </option>
                ))}
              </select>
            </label>
          ) : null}

          <div>
            <p className="mb-1 text-sm font-semibold text-[#4d6288]">Votre note</p>
            <div className="flex items-center gap-1.5 text-[#ef8f24]">
              {Array.from({ length: 5 }).map((_, index) => {
                const active = index < editor.rating;
                return (
                  <button
                    key={`editor-star-${index}`}
                    type="button"
                    onClick={() => onRatingChange(index + 1)}
                    className="inline-flex"
                    aria-label={`Donner ${index + 1} etoiles`}
                  >
                    <Star className={`h-7 w-7 ${active ? "fill-current" : "fill-transparent"}`} />
                  </button>
                );
              })}
            </div>
          </div>

          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-[#4d6288]">Commentaire</span>
            <textarea
              value={editor.comment}
              onChange={(event) => onCommentChange(event.target.value)}
              rows={5}
              placeholder="Partagez votre experience..."
              className="w-full rounded-xl border border-[#d6e0f2] px-3 py-2 text-sm text-[#223a63] outline-none focus:border-[#1f59cf]"
            />
          </label>
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center rounded-xl border border-[#d3ddf2] px-4 text-sm font-semibold text-[#556f9c] hover:bg-[#f6f9ff]"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={submitBusy}
            className="inline-flex h-10 items-center rounded-xl bg-[#1f59cf] px-4 text-sm font-semibold text-white hover:bg-[#194db3] disabled:cursor-wait disabled:bg-[#8eace6]"
          >
            Enregistrer
          </button>
        </div>
      </div>
    </div>
  );
}
