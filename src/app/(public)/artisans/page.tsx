"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import Navbar from "@/components/navigation/Navbar";
import type { PublicArtisan } from "@/types/public-services";
import ArtisansFooter from "./components/ArtisansFooter";
import ArtisanCard from "./components/ArtisanCard";
import FiltersSidebar from "./components/FiltersSidebar";
import Pagination from "./components/Pagination";
import { useArtisans } from "./hooks/useArtisans";
import type { ArtisanSortMode } from "./hooks/useArtisans";
import { isFavoriteAuthError, redirectToLoginWithReturn, setArtisanFavorite } from "@/lib/favorite-artisans";
import { getStaticAssetUrl } from "@/lib/cloudinary-static-assets";

type ArtisanCardData = {
  id: number;
  name: string;
  avatar?: string;
  specialty: string;
  location?: string;
  rating: number;
  reviews: number;
  description: string;
  coverImage?: string;
  priceFrom: number;
  priceLabel: string;
  isFavorite: boolean;
};

function getFallbackDescription(specialty?: string) {
  const s = specialty?.trim();
  return s
    ? `Expert en ${s.toLowerCase()} et depannage urgent.`
    : "Expert en installations et depannage urgent.";
}

const SORT_OPTIONS: { label: string; value: ArtisanSortMode }[] = [
  { label: "Récemment ajoutés", value: "newest" },
  { label: "Meilleure note", value: "rating_desc" },
  { label: "Prix croissant", value: "price_asc" },
  { label: "Prix décroissant", value: "price_desc" },
];

function ArtisansPageInner() {
  const {
    artisans,
    categories,
    loading,
    total,
    totalPages,
    filters,
    setFilters,
    clearFilters,
  } = useArtisans();

  const [view, setView] = useState<"grid" | "list">("grid");
  const [favoriteOverrides, setFavoriteOverrides] = useState<Record<number, boolean>>({});
  const [favoriteBusy, setFavoriteBusy] = useState<Record<number, boolean>>({});

  const cards = useMemo<ArtisanCardData[]>(() => {
    return artisans.map((artisan: PublicArtisan) => {
      const specialty = artisan.specialty?.trim() || "Artisan";
      const priceFrom =
        typeof artisan.base_price === "number" && artisan.base_price > 0
          ? artisan.base_price
          : 0;

      return {
        id: artisan.id,
        name: artisan.name,
        avatar: artisan.avatar,
        specialty,
        location: artisan.location,
        rating: typeof artisan.rating === "number" ? artisan.rating : 0,
        reviews:
          typeof artisan.reviews === "number" ? Number(artisan.reviews) : 0,
        description:
          artisan.description?.trim() || getFallbackDescription(specialty),
        coverImage: artisan.cover_image,
        priceFrom,
        priceLabel: priceFrom > 0 ? "Tarif horaire des" : "Sur devis",
        isFavorite: favoriteOverrides[artisan.id] ?? Boolean(artisan.is_favorite),
      };
    });
  }, [artisans, favoriteOverrides]);

  const handleToggleFavorite = useCallback(async (artisanId: number, nextValue: boolean) => {
    setFavoriteBusy((prev) => ({ ...prev, [artisanId]: true }));
    setFavoriteOverrides((prev) => ({ ...prev, [artisanId]: nextValue }));

    try {
      await setArtisanFavorite(artisanId, nextValue);
    } catch (error) {
      setFavoriteOverrides((prev) => {
        const rollback = { ...prev };
        delete rollback[artisanId];
        return rollback;
      });

      if (isFavoriteAuthError(error)) {
        redirectToLoginWithReturn();
      }
    } finally {
      setFavoriteBusy((prev) => {
        const next = { ...prev };
        delete next[artisanId];
        return next;
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col">
      <Navbar />

      <PageContainer className="flex-1 py-6">
        <nav className="flex items-center gap-1.5 text-sm mb-4">
          <Link
            href="/"
            className="flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors"
          >
            <Image
              src={getStaticAssetUrl("/Icon_1.png")}
              alt="Accueil"
              width={16}
              height={16}
              className="w-4 h-4"
            />
            Accueil
          </Link>
          <svg
            className="w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 5l7 7-7 7"
            />
          </svg>
          <span className="text-blue-600 font-medium">Trouver un artisan</span>
        </nav>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">
          Nos Artisans Qualifiés
        </h1>
        <p className="text-gray-500 text-sm mb-7">
          {loading
            ? "Chargement..."
            : `${total} professionnel${total !== 1 ? "s" : ""} verifies disponibles pres de chez vous.`}
        </p>

        <div className="flex gap-6 items-start">
          <aside className="w-64 shrink-0 hidden xl:block">
            <FiltersSidebar
              categories={categories}
              loading={loading}
              filters={filters}
              onFiltersChange={setFilters}
              onClearAll={clearFilters}
            />
          </aside>

          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-5 py-3.5 flex items-center justify-between mb-5">
              <span className="text-gray-700 text-sm font-semibold">
                {loading ? "..." : `${total} resultats trouves`}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Trier par :</span>
                <div className="relative">
                  <select
                    value={filters.sort}
                    onChange={(e) =>
                      setFilters({
                        sort: e.target.value as ArtisanSortMode,
                        page: 1,
                      })
                    }
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 appearance-none pr-7 bg-white outline-none focus:border-blue-400 cursor-pointer"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <svg
                    className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </div>

                <div className="relative flex items-center gap-1 border border-gray-200 rounded-lg p-1 bg-gray-50 overflow-hidden">
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1 left-1 h-[calc(100%-8px)] w-[calc(50%-2px)] rounded-md bg-blue-600 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                      view === "list"
                        ? "translate-x-[calc(100%+4px)]"
                        : "translate-x-0"
                    }`}
                  />
                  <button
                    onClick={() => setView("grid")}
                    className={`relative z-10 p-1.5 rounded-md cursor-pointer transition-all duration-200 ${
                      view === "grid"
                        ? "text-white scale-110"
                        : "text-gray-400 hover:text-gray-600 hover:scale-105"
                    }`}
                    aria-label="Vue grille"
                  >
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <rect x="1" y="1" width="6" height="6" rx="1" />
                      <rect x="9" y="1" width="6" height="6" rx="1" />
                      <rect x="1" y="9" width="6" height="6" rx="1" />
                      <rect x="9" y="9" width="6" height="6" rx="1" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={`relative z-10 p-1.5 rounded-md cursor-pointer transition-all duration-200 ${
                      view === "list"
                        ? "text-white scale-110"
                        : "text-gray-400 hover:text-gray-600 hover:scale-105"
                    }`}
                    aria-label="Vue liste"
                  >
                    <svg
                      width="16"
                      height="16"
                      fill="currentColor"
                      viewBox="0 0 16 16"
                    >
                      <rect x="1" y="2" width="14" height="2.5" rx="1" />
                      <rect x="1" y="6.75" width="14" height="2.5" rx="1" />
                      <rect x="1" y="11.5" width="14" height="2.5" rx="1" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 justify-items-center xl:justify-items-start"
                    : "flex flex-col gap-4"
                }
              >
                {Array.from({ length: 6 }).map((_, i) => (
                  <div
                    key={i}
                    className="h-100.75 w-full max-w-70.75 skeleton-alive rounded-[18px] border border-gray-200 bg-white"
                  />
                ))}
              </div>
            ) : cards.length === 0 ? (
              <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center text-gray-400 text-sm">
                Aucun artisan ne correspond a vos criteres.
              </div>
            ) : (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 justify-items-center xl:justify-items-start"
                    : "flex flex-col gap-4"
                }
              >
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
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            )}

            {!loading && totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <Pagination
                  page={filters.page}
                  setPage={(p: number) => setFilters({ page: p })}
                  total={totalPages}
                />
              </div>
            )}
          </main>
        </div>
      </PageContainer>

      <ArtisansFooter />
    </div>
  );
}

export default function ArtisansPage() {
  return (
    <Suspense>
      <ArtisansPageInner />
    </Suspense>
  );
}
