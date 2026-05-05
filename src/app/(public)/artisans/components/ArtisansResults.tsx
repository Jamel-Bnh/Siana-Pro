import ArtisanCard from "./ArtisanCard";
import Pagination from "./Pagination";
import type { ArtisanCardData } from "../types";

interface ArtisansResultsProps {
  loading: boolean;
  cards: ArtisanCardData[];
  view: "grid" | "list";
  favoriteBusy: Record<number, boolean>;
  onToggleFavorite: (
    artisanId: number,
    nextValue: boolean,
  ) => void | Promise<void>;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

function getResultsLayout(view: "grid" | "list") {
  return view === "grid"
    ? "grid grid-cols-1 gap-4 justify-items-center sm:grid-cols-2 sm:gap-5 xl:grid-cols-3 xl:justify-items-start"
    : "flex flex-col gap-4";
}

export default function ArtisansResults({
  loading,
  cards,
  view,
  favoriteBusy,
  onToggleFavorite,
  page,
  totalPages,
  onPageChange,
}: ArtisansResultsProps) {
  if (loading) {
    return (
      <div className={getResultsLayout(view)}>
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="h-100.75 w-full max-w-70.75 rounded-[18px] border border-gray-200 bg-white skeleton-alive"
          />
        ))}
      </div>
    );
  }

  if (cards.length === 0) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white px-5 py-10 text-center text-sm text-gray-400 sm:px-6 sm:py-12">
        Aucun artisan ne correspond a vos criteres.
      </div>
    );
  }

  return (
    <>
      <div className={getResultsLayout(view)}>
        {cards.map((card) => (
          <ArtisanCard
            key={card.id}
            id={card.id}
            coverImage={card.coverImage}
            description={card.description}
            priceFrom={card.priceFrom}
            priceLabel={card.priceLabel}
            artisanName={card.name}
            artisanAvatar={card.avatar}
            artisanRating={card.rating}
            artisanReviews={card.reviews}
            artisanSpecialty={card.specialty}
            artisanLocation={card.location}
            isAvailable
            isFavorite={card.isFavorite}
            favoriteBusy={Boolean(favoriteBusy[card.id])}
            view={view}
            onToggleFavorite={onToggleFavorite}
          />
        ))}
      </div>

      {totalPages > 1 && (
        <div className="mt-8 flex justify-center">
          <Pagination page={page} setPage={onPageChange} total={totalPages} />
        </div>
      )}
    </>
  );
}
