"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import PageContainer from "@/components/layout/PageContainer";
import type { PublicArtisan } from "@/types/public-services";
import ArtisansFooter from "./components/ArtisansFooter";
import ArtisansNavBar from "./components/ArtisansNavBar";
import ArtisanCard from "./components/ArtisanCard";
import FiltersSidebar from "./components/FiltersSidebar";
import Pagination from "./components/Pagination";
import { useArtisans } from "./hooks/useArtisans";

const ITEMS_PER_PAGE = 6;
type SortMode = "recent" | "note";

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
  createdAt: number;
};

function normalize(value?: string): string {
  return (value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, ""); // strip accents for robust matching
}

function getFallbackDescription(specialty?: string) {
  const s = specialty?.trim();
  return s
    ? `Expert en ${s.toLowerCase()} et dépannage urgent.`
    : "Expert en installations et dépannage urgent.";
}

export default function ArtisansPage() {
  const { artisans, categories, loading } = useArtisans();

  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [sort, setSort] = useState<SortMode>("recent");
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [minNote, setMinNote] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  // ville starts empty — means "all cities", user picks one to filter
  const [ville, setVille] = useState("");

  const toggleCategory = (id: number) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setPage(1);
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setMinNote("");
    setMin("");
    setMax("");
    setVille("");
    setPage(1);
  };

  const categoryNameById = useMemo(() => {
    const map = new Map<number, string>();
    categories.forEach((cat) => map.set(cat.id, normalize(cat.name)));
    return map;
  }, [categories]);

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
        priceLabel: priceFrom > 0 ? "Tarif horaire dès" : "Sur devis",
        createdAt: artisan.created_at ?? 0,
      };
    });
  }, [artisans]);

  const filteredCards = useMemo(() => {
    let result = [...cards];

    // ── Specialty / category filter ─────────────────────────────────────────
    if (selectedCategories.length > 0) {
      const selectedNames = selectedCategories
        .map((id) => categoryNameById.get(id) ?? "")
        .filter(Boolean);
      result = result.filter((card) => {
        const s = normalize(card.specialty);
        return selectedNames.some(
          (name) => s.includes(name) || name.includes(s)
        );
      });
    }

    // ── Minimum rating filter ───────────────────────────────────────────────
    if (minNote !== "") {
      const minRating = parseFloat(minNote);
      if (!Number.isNaN(minRating)) {
        result = result.filter((c) => c.rating >= minRating);
      }
    }

    // ── Price min filter ────────────────────────────────────────────────────
    if (min !== "") {
      const minPrice = parseFloat(min);
      if (!Number.isNaN(minPrice)) {
        // priceFrom === 0 means "Sur devis" — exclude from price filtering
        result = result.filter(
          (c) => c.priceFrom === 0 || c.priceFrom >= minPrice
        );
      }
    }

    // ── Price max filter ────────────────────────────────────────────────────
    if (max !== "") {
      const maxPrice = parseFloat(max);
      if (!Number.isNaN(maxPrice)) {
        result = result.filter(
          (c) => c.priceFrom === 0 || c.priceFrom <= maxPrice
        );
      }
    }

    // ── City / location filter ──────────────────────────────────────────────
    // Only filter when user has actually selected a city (ville !== "")
    if (ville.trim() !== "") {
      const selectedCity = normalize(ville);
      result = result.filter((c) => {
        const loc = normalize(c.location);
        // If artisan has no location data, keep them visible
        if (!loc) return true;
        return loc.includes(selectedCity);
      });
    }

    // ── Sort ────────────────────────────────────────────────────────────────
    if (sort === "note") {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // "recent" — sort by createdAt desc, then id desc as tiebreaker
      result.sort((a, b) => b.createdAt - a.createdAt || b.id - a.id);
    }

    return result;
  }, [cards, selectedCategories, categoryNameById, minNote, min, max, ville, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredCards.length / ITEMS_PER_PAGE));
  const paginatedCards = filteredCards.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  // Reset to page 1 if current page is out of range after filtering
  if (page > totalPages && totalPages > 0) setPage(1);

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col">
      <ArtisansNavBar />

      <PageContainer className="flex-1 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm mb-4">
          <Link
            href="/"
            className="flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors"
          >
            <Image
              src="/Icon_1.png"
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
            : `${filteredCards.length} professionnel${filteredCards.length !== 1 ? "s" : ""} vérifiés disponibles près de chez vous.`}
        </p>

        <div className="flex gap-6 items-start">
          <aside className="w-64 shrink-0 hidden xl:block">
            <FiltersSidebar
              categories={categories}
              loading={loading}
              selectedCategories={selectedCategories}
              onToggleCategory={toggleCategory}
              minNote={minNote}
              onMinNoteChange={(v) => {
                setMinNote(v);
                setPage(1);
              }}
              min={min}
              onMinChange={(v) => {
                setMin(v);
                setPage(1);
              }}
              max={max}
              onMaxChange={(v) => {
                setMax(v);
                setPage(1);
              }}
              ville={ville}
              onVilleChange={(v) => {
                setVille(v);
                setPage(1);
              }}
              onClearAll={clearAll}
            />
          </aside>

          <main className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-5 py-3.5 flex items-center justify-between mb-5">
              <span className="text-gray-700 text-sm font-semibold">
                {loading ? "..." : `${filteredCards.length} résultats trouvés`}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Trier par :</span>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => {
                      setSort(e.target.value as SortMode);
                      setPage(1);
                    }}
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 appearance-none pr-7 bg-white outline-none focus:border-blue-400 cursor-pointer"
                  >
                    <option value="recent">Récemment ajoutés</option>
                    <option value="note">Meilleure note</option>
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
                  {/* Animated sliding pill */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1 left-1 h-[calc(100%-8px)] w-[calc(50%-2px)] rounded-md bg-blue-600 transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${view === "list" ? "translate-x-[calc(100%+4px)]" : "translate-x-0"}`}
                  />
                  <button
                    onClick={() => setView("grid")}
                    className={`relative z-10 p-1.5 rounded-md cursor-pointer transition-all duration-200 ${view === "grid" ? "text-white scale-110" : "text-gray-400 hover:text-gray-600 hover:scale-105"}`}
                    aria-label="Vue grille"
                  >
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <rect x="1" y="1" width="6" height="6" rx="1" />
                      <rect x="9" y="1" width="6" height="6" rx="1" />
                      <rect x="1" y="9" width="6" height="6" rx="1" />
                      <rect x="9" y="9" width="6" height="6" rx="1" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setView("list")}
                    className={`relative z-10 p-1.5 rounded-md cursor-pointer transition-all duration-200 ${view === "list" ? "text-white scale-110" : "text-gray-400 hover:text-gray-600 hover:scale-105"}`}
                    aria-label="Vue liste"
                  >
                    <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                      <rect x="1" y="2" width="14" height="2.5" rx="1" />
                      <rect x="1" y="6.75" width="14" height="2.5" rx="1" />
                      <rect x="1" y="11.5" width="14" height="2.5" rx="1" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Cards */}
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
                    className="h-100.75 w-full max-w-70.75 animate-pulse rounded-[18px] border border-gray-200 bg-white"
                  />
                ))}
              </div>
            ) : paginatedCards.length === 0 ? (
              <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center text-gray-400 text-sm">
                Aucun artisan ne correspond à vos critères.
              </div>
            ) : (
              <div
                className={
                  view === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 justify-items-center xl:justify-items-start"
                    : "flex flex-col gap-4"
                }
              >
                {paginatedCards.map((card) => (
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
                  />
                ))}
              </div>
            )}

            {!loading && totalPages > 1 && (
              <div className="flex justify-center mt-8">
                <Pagination page={page} setPage={setPage} total={totalPages} />
              </div>
            )}
          </main>
        </div>
      </PageContainer>

      <ArtisansFooter />
    </div>
  );
}