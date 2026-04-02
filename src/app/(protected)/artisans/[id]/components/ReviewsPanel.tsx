import { Star } from "lucide-react";
import type { ArtisanReview } from "../hooks/useArtisanProfile";

type ReviewsPanelProps = {
  reviews: ArtisanReview[];
  fallbackAverage?: number;
  fallbackCount?: number;
};

function getRelativeDate(unixSeconds?: number) {
  if (!unixSeconds || unixSeconds <= 0) {
    return "recent";
  }

  const diffDays = Math.max(
    0,
    Math.floor((Date.now() - unixSeconds * 1000) / (1000 * 60 * 60 * 24)),
  );

  if (diffDays === 0) return "aujourd'hui";
  if (diffDays === 1) return "il y a 1 jour";
  if (diffDays < 7) return `il y a ${diffDays} jours`;
  if (diffDays < 30) return `il y a ${Math.floor(diffDays / 7)} semaines`;
  return `il y a ${Math.floor(diffDays / 30)} mois`;
}

function getInitial(username?: string) {
  const value = (username || "U").trim();
  return value.slice(0, 1).toUpperCase();
}

export default function ReviewsPanel({
  reviews,
  fallbackAverage = 0,
  fallbackCount = 0,
}: ReviewsPanelProps) {
  const counted = [1, 2, 3, 4, 5].reduce<Record<number, number>>((acc, rate) => {
    acc[rate] = reviews.filter((review) => review.rating === rate).length;
    return acc;
  }, {});

  const reviewCount = reviews.length > 0 ? reviews.length : fallbackCount;
  const averageRaw =
    reviews.length > 0
      ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
      : fallbackAverage;
  const average = Number.isFinite(averageRaw) ? averageRaw : 0;

  return (
    <section className="rounded-2xl border border-[#e1e6ef] bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.05)]">
      <h2 className="text-[28px] font-extrabold text-[#111a2d]">Avis Clients</h2>

      <div className="mt-4 rounded-xl bg-[#f8faff] p-4">
        <div className="grid gap-5 md:grid-cols-[120px_1fr] md:items-center">
          <div>
            <p className="text-5xl font-extrabold leading-none text-[#101828]">
              {average.toFixed(1)}
            </p>
            <div className="mt-2 flex items-center gap-0.5 text-[#1f4fbf]">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={`summary-star-${index}`}
                  className={`h-4 w-4 ${index < Math.round(average) ? "fill-[#1f4fbf]" : "fill-transparent"}`}
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-[#657795]">Base sur {reviewCount} avis</p>
          </div>

          <div className="space-y-2.5">
            {[5, 4, 3, 2, 1].map((rate) => {
              const count = counted[rate] || 0;
              const percent = reviewCount > 0 ? (count / reviewCount) * 100 : 0;
              return (
                <div key={`rate-${rate}`} className="grid grid-cols-[18px_1fr_34px] items-center gap-2 text-xs text-[#5f7091]">
                  <span>{rate}</span>
                  <div className="h-2 overflow-hidden rounded-full bg-[#e4eaf6]">
                    <div className="h-full rounded-full bg-[#1f4fbf]" style={{ width: `${percent}%` }} />
                  </div>
                  <span className="text-right">{Math.round(percent)}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-4">
        {(reviews.length ? reviews.slice(0, 2) : []).map((review) => (
          <article key={review.id} className="border-b border-[#e8edf6] pb-4 last:border-b-0">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#dce8ff] text-xs font-bold text-[#2d5dd4]">
                  {getInitial(review.client?.username)}
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1a2845]">{review.client?.username || "Client"}</p>
                  <p className="text-xs text-[#7a8cab]">{getRelativeDate(review.created_at)}</p>
                </div>
              </div>

              <div className="flex items-center gap-0.5 text-[#1f4fbf]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={`review-${review.id}-star-${index}`}
                    className={`h-3.5 w-3.5 ${index < review.rating ? "fill-[#1f4fbf]" : "fill-transparent"}`}
                  />
                ))}
              </div>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[#425574]">
              {review.comment?.trim() || "Aucun commentaire specifique."}
            </p>
          </article>
        ))}

        {reviews.length === 0 ? (
          <p className="rounded-lg bg-[#f8faff] px-4 py-3 text-sm text-[#61749a]">
            Aucun avis disponible pour le moment.
          </p>
        ) : null}
      </div>

      <button
        type="button"
        className="mt-4 inline-flex h-10 w-full items-center justify-center rounded-lg border border-[#d7deea] bg-white text-sm font-semibold text-[#1a2d4f] hover:bg-[#f9fbff]"
      >
        Voir plus d&apos;avis
      </button>
    </section>
  );
}
