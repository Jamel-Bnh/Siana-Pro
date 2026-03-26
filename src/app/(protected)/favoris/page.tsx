"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import type { PublicArtisan } from "@/types/public-services";
import FavoriteArtisanCard from "./components/FavoriteArtisanCard";
import FavorisFooter from "./components/FavorisFooter";
import FavorisNavbar from "./components/FavorisNavbar";
import FavoritesFiltersDrawer from "./components/FavoritesFiltersDrawer";
import BookingModal from "./components/BookingModal";
import { useFavoris } from "./hooks/useFavoris";

const SORT_OPTIONS = [
  { label: "Récent",           value: "recent"      },
  { label: "Meilleure note",   value: "rating_desc" },
  { label: "Prix croissant",   value: "price_asc"   },
  { label: "Prix décroissant", value: "price_desc"  },
  { label: "Nom",              value: "name_asc"    },
] as const;

function FavorisPageInner() {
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

  const [isDrawerOpen,     setIsDrawerOpen]     = useState(false);
  const [searchValue,      setSearchValue]      = useState(filters.q ?? "");
  const [selectedArtisan,  setSelectedArtisan]  = useState<PublicArtisan | null>(null);
  const [bookingError,     setBookingError]     = useState<string | null>(null);
  const [feedbackMessage,  setFeedbackMessage]  = useState<string | null>(null);

  useEffect(() => {
    if (!feedbackMessage) return;
    const t = window.setTimeout(() => setFeedbackMessage(null), 3000);
    return () => window.clearTimeout(t);
  }, [feedbackMessage]);

  async function handleRemoveFavorite(artisanId: number) {
    try {
      await removeFavorite(artisanId);
      setFeedbackMessage("Favori retiré avec succès.");
    } catch (error) {
      setFeedbackMessage(error instanceof Error ? error.message : "Impossible de retirer ce favori.");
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
      setFeedbackMessage("Réservation envoyée avec succès.");
    } catch (error) {
      setBookingError(error instanceof Error ? error.message : "Impossible de créer la réservation.");
    }
  }

  return (
    <div className="min-h-screen bg-[#f5f0eb] flex flex-col">
      <FavorisNavbar
        profile={profile}
        searchValue={searchValue}
        onSearchValueChange={setSearchValue}
        onSearchSubmit={() => setFilters({ q: searchValue || undefined, page: 1 })}
      />

      {/* Toast */}
      {feedbackMessage && (
        <div className="fixed right-6 top-20 z-50 rounded-xl bg-gray-900 px-5 py-3 text-sm text-white shadow-lg">
          {feedbackMessage}
        </div>
      )}

      <main className="flex-1">
        <div className="mx-auto w-full max-w-7xl px-6 py-10 lg:px-10">

          {/* Header row */}
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[42px] font-bold leading-tight tracking-tight text-[#1a0e08]">
                Mes Favoris
              </h1>
              <p className="mt-1 text-[16px] text-[#9a7a60]">
                Retrouvez ici vos artisans préférés pour vos futurs projets.
              </p>
            </div>

            <div className="flex items-center gap-3 self-start sm:pt-1">
              {/* Sort */}
              <div className="relative">
                <select
                  value={filters.sort}
                  onChange={(e) => setFilters({ sort: e.target.value as typeof filters.sort, page: 1 })}
                  className="appearance-none rounded-full border border-[#ddd5c8] bg-white py-2.5 pl-4 pr-10 text-[14px] font-medium text-[#1a0e08] outline-none shadow-sm hover:border-[#c5b8aa] focus:border-[#ff6b00]"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      Trier par: {opt.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9a7a60]" />
              </div>

              {/* Filter button */}
              <button
                type="button"
                onClick={() => setIsDrawerOpen(true)}
                className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#ddd5c8] bg-white shadow-sm hover:border-[#c5b8aa]"
                aria-label="Filtres"
              >
                <SlidersHorizontal className="h-4 w-4 text-[#1a0e08]" />
                {activeFiltersCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#ff6b00] text-[10px] font-bold text-white">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Error */}
          {pageError && (
            <div className="mb-8 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-600">
              {pageError}
            </div>
          )}

          {/* Cards */}
          {loading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-[340px] w-full animate-pulse rounded-[20px] bg-white/70" />
              ))}
            </div>
          ) : artisans.length === 0 ? (
            <div className="rounded-3xl border border-[#e8e0d6] bg-white px-8 py-16 text-center">
              <p className="text-[28px] font-bold text-[#1a0e08]">Aucun favori pour le moment</p>
              <p className="mx-auto mt-3 max-w-[500px] text-[16px] text-[#9a7a60]">
                Ajoutez des artisans depuis la page Artisans pour les retrouver ici.
              </p>
              <Link
                href="/artisans"
                className="mt-7 inline-flex rounded-full bg-[#ff6b00] px-6 py-3 text-[15px] font-semibold text-white hover:bg-[#e55f00] transition-colors"
              >
                Explorer les artisans
              </Link>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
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

              {hasMore && (
                <div className="mt-12 flex justify-center">
                  <button
                    type="button"
                    onClick={loadMore}
                    disabled={loadingMore}
                    className={`inline-flex items-center gap-2 rounded-full border border-[#ddd5c8] bg-white px-7 py-3 text-[15px] font-medium text-[#1a0e08] shadow-sm transition-colors ${
                      loadingMore ? "cursor-wait opacity-60" : "hover:bg-[#fff5ee] hover:border-[#c5b8aa]"
                    }`}
                  >
                    {loadingMore ? "Chargement..." : "Voir plus d'artisans"}
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <FavorisFooter categories={categories} />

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

export default function FavorisPage() {
  return (
    <Suspense>
      <FavorisPageInner />
    </Suspense>
  );
}