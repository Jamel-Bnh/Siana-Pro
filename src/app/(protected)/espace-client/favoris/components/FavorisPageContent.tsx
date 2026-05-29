"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";

import type { PublicArtisan } from "@/types/public-services";
import FavoriteArtisanCard from "@/app/(protected)/favoris/components/FavoriteArtisanCard";
import FavorisFooter from "@/app/(protected)/favoris/components/FavorisFooter";
import FavorisNavbar from "@/app/(protected)/favoris/components/FavorisNavbar";
import FavoritesFiltersDrawer from "@/app/(protected)/favoris/components/FavoritesFiltersDrawer";
import BookingModal from "@/app/(protected)/favoris/components/BookingModal";
import { useFavoris } from "@/app/(protected)/favoris/hooks/useFavoris";

type FavorisPageContentProps = {
  embedded?: boolean;
};

const SORT_OPTIONS = [
  { label: "Recent", value: "recent" },
  { label: "Meilleure note", value: "rating_desc" },
  { label: "Prix croissant", value: "price_asc" },
  { label: "Prix decroissant", value: "price_desc" },
  { label: "Nom", value: "name_asc" },
] as const;

export default function FavorisPageContent({
  embedded = false,
}: FavorisPageContentProps) {
  const {
    profile,
    categories,
    artisans,
    filters,
    loading,
    loadingMore,
    pageError,
    hasMore,
    favoriteBusy,
    bookingBusy,
    activeFiltersCount,
    setFilters,
    clearFilters,
    loadMore,
    removeFavorite,
    createBooking,
  } = useFavoris();

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(filters.q ?? "");
  const [selectedArtisan, setSelectedArtisan] = useState<PublicArtisan | null>(
    null,
  );
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  const titleColorClass = embedded ? "text-[#1f3d7a]" : "text-[#1a0e08]";
  const subtitleColorClass = embedded ? "text-[#5f739b]" : "text-[#9a7a60]";
  const selectBorderClass = embedded
    ? "border-[#cfdbf4] hover:border-[#b6caef] focus:border-[#1c5fd4]"
    : "border-[#ddd5c8] hover:border-[#c5b8aa] focus:border-[#ff6b00]";
  const iconTextClass = embedded ? "text-[#1f3d7a]" : "text-[#1a0e08]";
  const metaTextClass = embedded ? "text-[#5f739b]" : "text-[#9a7a60]";
  const chipCountClass = embedded ? "bg-[#1c5fd4]" : "bg-[#ff6b00]";
  const skeletonClass = embedded ? "bg-[#dce7ff]" : "bg-[#e8e0d6]";
  const emptySurfaceClass = embedded
    ? "rounded-3xl bg-[#f6f9ff]"
    : "rounded-3xl border border-[#e8e0d6] bg-[#faf7f3]";
  const emptyButtonClass = embedded
    ? "bg-[#1c5fd4] hover:bg-[#184fb2]"
    : "bg-[#ff6b00] hover:bg-[#e55f00]";
  const loadMoreButtonHoverClass = embedded
    ? "hover:border-[#b6caef] hover:bg-[#eef4ff]"
    : "hover:border-[#c5b8aa] hover:bg-[#fff5ee]";

  useEffect(() => {
    if (!feedbackMessage) return;
    const t = window.setTimeout(() => setFeedbackMessage(null), 3000);
    return () => window.clearTimeout(t);
  }, [feedbackMessage]);

  async function handleRemoveFavorite(artisanId: number) {
    try {
      await removeFavorite(artisanId);
      setFeedbackMessage("Favori retire avec succes.");
    } catch (error) {
      setFeedbackMessage(
        error instanceof Error
          ? error.message
          : "Impossible de retirer ce favori.",
      );
    }
  }

  async function handleBookingSubmit(payload: {
    partnerId: number;
    address: string;
    notes: string;
    scheduledAt: string;
    totalPrice: number;
  }) {
    try {
      setBookingError(null);
      await createBooking(payload);
      setSelectedArtisan(null);
      setFeedbackMessage("Reservation envoyee avec succes.");
    } catch (error) {
      setBookingError(
        error instanceof Error
          ? error.message
          : "Impossible de creer la reservation.",
      );
    }
  }

  return (
    <div
      className={`flex flex-col overflow-hidden ${
        embedded ? "min-h-[72vh] bg-[#edf2fb]" : "min-h-screen bg-[#f5f0eb]"
      }`}
    >
      {!embedded ? (
        <FavorisNavbar
          profile={profile}
          searchValue={searchValue}
          onSearchValueChange={setSearchValue}
          onSearchSubmit={() =>
            setFilters({ q: searchValue || undefined, page: 1 })
          }
        />
      ) : null}

      {feedbackMessage && (
        <div
          className={`fixed right-6 z-50 rounded-xl bg-gray-900 px-5 py-3 text-sm text-white shadow-lg ${
            embedded ? "top-6" : "top-20"
          }`}
        >
          {feedbackMessage}
        </div>
      )}

      <main className="flex-1 overflow-auto">
        <div className="w-full px-6 py-8 lg:px-10">
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1
                className={`text-[42px] font-bold leading-tight tracking-tight ${titleColorClass}`}
              >
                Mes Favoris
              </h1>
              <p className={`mt-1 text-[16px] ${subtitleColorClass}`}>
                Retrouvez ici vos artisans preferes pour vos futurs projets.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:pt-1">
              <div className="relative">
                <select
                  value={filters.sort}
                  onChange={(e) =>
                    setFilters({
                      sort: e.target.value as typeof filters.sort,
                      page: 1,
                    })
                  }
                  className={`appearance-none rounded-full border bg-white py-2.5 pl-4 pr-10 text-[14px] font-medium ${iconTextClass} outline-none shadow-sm ${selectBorderClass}`}
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      Trier par: {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className={`pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 ${metaTextClass}`}
                />
              </div>

              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className={`relative flex h-10 w-10 items-center justify-center rounded-full border bg-white shadow-sm ${selectBorderClass}`}
                aria-label="Filtres"
              >
                <SlidersHorizontal className={`h-4 w-4 ${iconTextClass}`} />
                {activeFiltersCount > 0 ? (
                  <span
                    className={`absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full ${chipCountClass} text-[10px] font-bold text-white`}
                  >
                    {activeFiltersCount}
                  </span>
                ) : null}
              </button>
            </div>
          </div>

          {pageError ? (
            <div className="mb-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
              {pageError}
            </div>
          ) : null}

          {loading ? (
            <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div
                  key={i}
                  className={`h-85 w-full skeleton-alive rounded-4xl ${skeletonClass}`}
                />
              ))}
            </div>
          ) : artisans.length === 0 ? (
            <div className={`${emptySurfaceClass} px-8 py-16 text-center`}>
              <p className={`text-[28px] font-bold ${titleColorClass}`}>
                Aucun favori pour le moment
              </p>
              <p
                className={`mx-auto mt-3 max-w-125 text-[16px] ${subtitleColorClass}`}
              >
                Ajoutez des artisans depuis la page Artisans pour les retrouver
                ici.
              </p>
              <Link
                href="/artisans"
                className={`mt-7 inline-flex rounded-full px-6 py-3 text-[15px] font-semibold text-white transition-colors ${emptyButtonClass}`}
              >
                Explorer les artisans
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 sm:gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {artisans.map((artisan) => (
                  <FavoriteArtisanCard
                    key={artisan.id}
                    artisan={artisan}
                    busy={Boolean(favoriteBusy[artisan.id])}
                    onRemove={handleRemoveFavorite}
                    onReserve={(a) => {
                      setBookingError(null);
                      setSelectedArtisan(a);
                    }}
                  />
                ))}
              </div>

              {hasMore ? (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={loadingMore}
                    className={`inline-flex items-center gap-2 rounded-full border px-7 py-3 text-[15px] font-medium ${iconTextClass} shadow-sm transition-colors ${selectBorderClass} ${
                      loadingMore
                        ? "cursor-wait opacity-60"
                        : loadMoreButtonHoverClass
                    }`}
                  >
                    {loadingMore ? "Chargement..." : "Voir plus d'artisans"}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </>
          )}
        </div>
      </main>

      {!embedded ? <FavorisFooter categories={categories} /> : null}

      <FavoritesFiltersDrawer
        open={isDrawerOpen}
        categories={categories}
        filters={filters}
        onClose={() => setIsDrawerOpen(false)}
        onFiltersChange={setFilters}
        onClearAll={() => {
          setSearchValue("");
          clearFilters();
        }}
      />

      <BookingModal
        key={selectedArtisan?.id ?? 0}
        artisan={selectedArtisan}
        profile={profile}
        busy={bookingBusy}
        error={bookingError}
        onClose={() => {
          setSelectedArtisan(null);
          setBookingError(null);
        }}
        onSubmit={handleBookingSubmit}
      />
    </div>
  );
}
