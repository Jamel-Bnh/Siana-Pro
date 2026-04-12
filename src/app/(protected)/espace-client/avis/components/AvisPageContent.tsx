"use client";

import { useEffect, useMemo, useState } from "react";

import {
  type MyReview,
  useMesAvis,
} from "../hooks/useMesAvis";
import type { EditorState, FilterKey, SortKey } from "../hooks/ui-types";
import AvisEditorModal from "./AvisEditorModal";
import AvisHeader from "./AvisHeader";
import AvisHistoryFooter from "./AvisHistoryFooter";
import AvisReviewCard from "./AvisReviewCard";
import AvisSidebar from "./AvisSidebar";
import AvisToolbar from "./AvisToolbar";

export default function AvisPageContent() {
  const {
    reviews,
    pendingReviews,
    artisanByPartnerId,
    stats,
    loading,
    error,
    busyReviewId,
    busyPartnerId,
    createReview,
    updateReview,
    deleteReview,
  } = useMesAvis();

  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [filterBy, setFilterBy] = useState<FilterKey>("all");
  const [sortBy, setSortBy] = useState<SortKey>("recent");
  const [editor, setEditor] = useState<EditorState | null>(null);

  useEffect(() => {
    if (!feedbackMessage) {
      return;
    }

    const timeoutId = window.setTimeout(() => setFeedbackMessage(null), 3200);
    return () => window.clearTimeout(timeoutId);
  }, [feedbackMessage]);

  const visibleReviews = useMemo(() => {
    const filtered = reviews.filter((review) => {
      if (filterBy === "all") {
        return true;
      }

      return review.status === filterBy;
    });

    const sorted = [...filtered];
    sorted.sort((left, right) => {
      if (sortBy === "oldest") {
        return left.created_at - right.created_at;
      }

      if (sortBy === "rating_desc") {
        return right.rating - left.rating || right.created_at - left.created_at;
      }

      if (sortBy === "rating_asc") {
        return left.rating - right.rating || right.created_at - left.created_at;
      }

      return right.created_at - left.created_at;
    });

    return sorted;
  }, [filterBy, reviews, sortBy]);

  function openCreateEditor(partnerId?: number) {
    setEditor({
      mode: "create",
      partnerId: partnerId ?? pendingReviews[0]?.partnerId ?? null,
      rating: 5,
      comment: "",
    });
  }

  function openEditEditor(review: MyReview) {
    setEditor({
      mode: "edit",
      reviewId: review.id,
      partnerId: review.partner_id,
      rating: review.rating,
      comment: review.comment || "",
    });
  }

  async function handleDelete(review: MyReview) {
    const shouldDelete = window.confirm("Supprimer cet avis ? Cette action est irreversible.");
    if (!shouldDelete) {
      return;
    }

    try {
      await deleteReview(review.id);
      setFeedbackMessage("Avis supprime.");
    } catch (deleteError) {
      setFeedbackMessage(
        deleteError instanceof Error
          ? deleteError.message
          : "Impossible de supprimer cet avis.",
      );
    }
  }

  async function handleSubmitEditor() {
    if (!editor) {
      return;
    }

    if (!editor.partnerId) {
      setFeedbackMessage("Selectionnez un artisan.");
      return;
    }

    if (editor.rating < 1 || editor.rating > 5) {
      setFeedbackMessage("La note doit etre comprise entre 1 et 5.");
      return;
    }

    try {
      if (editor.mode === "edit" && editor.reviewId) {
        await updateReview(editor.reviewId, {
          rating: editor.rating,
          comment: editor.comment,
        });
        setFeedbackMessage("Avis modifie avec succes.");
      } else {
        await createReview({
          partnerId: editor.partnerId,
          rating: editor.rating,
          comment: editor.comment,
        });
        setFeedbackMessage("Avis ajoute avec succes.");
      }

      setEditor(null);
    } catch (submitError) {
      setFeedbackMessage(
        submitError instanceof Error
          ? submitError.message
          : "Impossible d'enregistrer cet avis.",
      );
    }
  }

  return (
    <section className="min-h-[72vh] overflow-hidden rounded-3xl bg-[#edf2fb] px-6 py-8 lg:px-10">
      {feedbackMessage ? (
        <div className="fixed right-6 top-24 z-50 rounded-xl bg-[#111827] px-5 py-3 text-sm text-white shadow-xl">
          {feedbackMessage}
        </div>
      ) : null}

      <AvisHeader />

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,0.82fr)_minmax(0,1.78fr)]">
        <AvisSidebar
          loading={loading}
          pendingReviews={pendingReviews}
          artisanByPartnerId={artisanByPartnerId}
          stats={stats}
          busyPartnerId={busyPartnerId}
          onCreateForPartner={openCreateEditor}
          onCreateGlobal={() => openCreateEditor()}
        />

        <div>
          <AvisToolbar
            filterBy={filterBy}
            sortBy={sortBy}
            onFilterChange={setFilterBy}
            onSortChange={setSortBy}
          />

          {error ? (
            <div className="mb-4 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          <div className="space-y-4">
            {loading
              ? Array.from({ length: 2 }).map((_, index) => (
                  <div
                    key={`review-skeleton-${index}`}
                    className="h-58 skeleton-alive rounded-3xl border border-[#d6e0f2] bg-[#eef4ff]"
                  />
                ))
              : visibleReviews.map((review) => (
                  <AvisReviewCard
                    key={review.id}
                    review={review}
                    artisan={artisanByPartnerId[review.partner_id]}
                    busy={busyReviewId === review.id}
                    onEdit={openEditEditor}
                    onDelete={(item) => {
                      void handleDelete(item);
                    }}
                  />
                ))}

            {!loading && visibleReviews.length === 0 ? (
              <article className="rounded-3xl border border-[#d6e0f2] bg-[#f5f8ff] px-6 py-10 text-center">
                <p className="text-[26px] font-bold text-[#213b70]">Aucun avis dans cette vue</p>
                <p className="mt-2 text-[16px] text-[#627ca8]">
                  Changez le filtre ou ajoutez un nouvel avis depuis la colonne de gauche.
                </p>
              </article>
            ) : null}

            <AvisHistoryFooter />
          </div>
        </div>
      </div>

      {editor ? (
        <AvisEditorModal
          editor={editor}
          pendingReviews={pendingReviews}
          busyReviewId={busyReviewId}
          busyPartnerId={busyPartnerId}
          onClose={() => setEditor(null)}
          onPartnerChange={(partnerId) =>
            setEditor((prev) =>
              prev
                ? {
                    ...prev,
                    partnerId,
                  }
                : prev,
            )
          }
          onRatingChange={(rating) =>
            setEditor((prev) =>
              prev
                ? {
                    ...prev,
                    rating,
                  }
                : prev,
            )
          }
          onCommentChange={(comment) =>
            setEditor((prev) =>
              prev
                ? {
                    ...prev,
                    comment,
                  }
                : prev,
            )
          }
          onSubmit={() => {
            void handleSubmitEditor();
          }}
        />
      ) : null}
    </section>
  );
}

