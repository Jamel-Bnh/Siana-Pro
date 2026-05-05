"use client";

import { Suspense, useCallback, useMemo, useState } from "react";
import PageContainer from "@/components/layout/PageContainer";
import Navbar from "@/components/navigation/Navbar";
import ArtisansFooter from "./components/ArtisansFooter";
import FiltersSidebar from "./components/FiltersSidebar";
import ArtisansBreadcrumb from "./components/ArtisansBreadcrumb";
import ArtisansTopControls from "./components/ArtisansTopControls";
import MobileFiltersSheet from "./components/MobileFiltersSheet";
import ArtisansResults from "./components/ArtisansResults";
import { useArtisans } from "./hooks/useArtisans";
import {
  isFavoriteAuthError,
  redirectToLoginWithReturn,
  setArtisanFavorite,
} from "@/lib/favorite-artisans";
import { SORT_OPTIONS } from "./constants";
import { mapArtisanToCardData } from "./types";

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
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [favoriteOverrides, setFavoriteOverrides] = useState<
    Record<number, boolean>
  >({});
  const [favoriteBusy, setFavoriteBusy] = useState<Record<number, boolean>>({});

  const cards = useMemo(
    () =>
      artisans.map((artisan) =>
        mapArtisanToCardData(artisan, favoriteOverrides),
      ),
    [artisans, favoriteOverrides],
  );

  const handleToggleFavorite = useCallback(
    async (artisanId: number, nextValue: boolean) => {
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
    },
    [],
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#f4f6fb]">
      <Navbar />

      <PageContainer className="flex-1 py-4 sm:py-6">
        <ArtisansBreadcrumb />

        <h1 className="mb-1 text-2xl font-extrabold text-gray-900 sm:text-3xl">
          Nos Artisans Qualifiés
        </h1>
        <p className="mb-5 text-sm text-gray-500 sm:mb-7">
          {loading
            ? "Chargement..."
            : `${total} professionnel${total !== 1 ? "s" : ""} verifies disponibles pres de chez vous.`}
        </p>

        <div className="flex flex-col items-start gap-4 xl:flex-row xl:gap-6">
          <aside className="w-64 shrink-0 hidden xl:block">
            <FiltersSidebar
              categories={categories}
              loading={loading}
              filters={filters}
              onFiltersChange={setFilters}
              onClearAll={clearFilters}
            />
          </aside>

          <main className="min-w-0 flex-1 w-full">
            <ArtisansTopControls
              loading={loading}
              total={total}
              sort={filters.sort}
              view={view}
              sortOptions={SORT_OPTIONS}
              onSortChange={(sort) => setFilters({ sort, page: 1 })}
              onViewChange={setView}
              onOpenFilters={() => setMobileFiltersOpen(true)}
            />

            <ArtisansResults
              loading={loading}
              cards={cards}
              view={view}
              favoriteBusy={favoriteBusy}
              onToggleFavorite={handleToggleFavorite}
              page={filters.page}
              totalPages={totalPages}
              onPageChange={(p) => setFilters({ page: p })}
            />
          </main>
        </div>

        <MobileFiltersSheet
          open={mobileFiltersOpen}
          categories={categories}
          loading={loading}
          filters={filters}
          onFiltersChange={setFilters}
          onClearAll={clearFilters}
          onClose={() => setMobileFiltersOpen(false)}
        />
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
