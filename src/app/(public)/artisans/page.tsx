"use client";

import { useState, useMemo } from 'react';
import PageContainer from '@/components/layout/PageContainer';
import ArtisansFooter from './components/ArtisansFooter';
import ArtisansNavBar from './components/ArtisansNavBar';
import ArtisanCard from './components/ArtisanCard';
import FiltersSidebar from './components/FiltersSidebar';
import Pagination from './components/Pagination';
import Link from 'next/link';
import { useArtisans } from './hooks/useArtisans';
import type { PublicArtisan, PublicService } from '@/types/public-services';

const ITEMS_PER_PAGE = 6;

// Fisher-Yates shuffle — runs once on load, stable across re-renders via useMemo
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function ArtisansPage() {
  const { artisans, services, categories, loading } = useArtisans();

  const [page, setPage] = useState(1);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState<'aleatoire' | 'prix_asc' | 'prix_desc'>('aleatoire');
  const [selectedCategories, setSelectedCategories] = useState<number[]>([]);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");
  const [minNote, setMinNote] = useState("");
  const [ville, setVille] = useState("Tunis");

  const toggleCategory = (id: number) => {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setPage(1);
  };

  const clearAll = () => {
    setSelectedCategories([]);
    setMinNote("");
    setMin("");
    setMax("");
    setVille("Tunis");
    setPage(1);
  };

  // Shuffle once when services load — stable reference
  const shuffledServices = useMemo<PublicService[]>(() => {
    if (services.length === 0) return [];
    return shuffle(services);
  }, [services]);

  // category name (lowercase) → artisan (exact match from seed data)
  const artisanByCategoryName = useMemo(() => {
    const map = new Map<string, PublicArtisan>();
    artisans.forEach((a: PublicArtisan) => {
      const key = (a.specialty ?? "").toLowerCase().trim();
      if (key && !map.has(key)) map.set(key, a);
    });
    return map;
  }, [artisans]);

  const getArtisanForService = (categoryName?: string): PublicArtisan | undefined => {
    if (!categoryName) return undefined;
    return artisanByCategoryName.get(categoryName.toLowerCase().trim());
  };

  const filteredServices = useMemo(() => {
    let result = [...shuffledServices];

    if (selectedCategories.length > 0) {
      result = result.filter((s) => selectedCategories.includes(s.category_id));
    }

    if (min !== "") {
      const minPrice = parseFloat(min);
      if (!isNaN(minPrice)) result = result.filter((s) => s.base_price >= minPrice);
    }

    if (max !== "") {
      const maxPrice = parseFloat(max);
      if (!isNaN(maxPrice)) result = result.filter((s) => s.base_price <= maxPrice);
    }

    if (sort === 'prix_asc') result = [...result].sort((a, b) => a.base_price - b.base_price);
    else if (sort === 'prix_desc') result = [...result].sort((a, b) => b.base_price - a.base_price);
    // 'aleatoire' keeps the shuffled order

    return result;
  }, [shuffledServices, selectedCategories, min, max, sort]);

  const totalPages = Math.max(1, Math.ceil(filteredServices.length / ITEMS_PER_PAGE));
  const paginatedServices = filteredServices.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  if (page > totalPages && totalPages > 0) setPage(1);

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col">
      <ArtisansNavBar />

      <PageContainer className="flex-1 py-6">
        <nav className="flex items-center gap-1.5 text-sm mb-4">
          <Link href="/" className="flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7m-9 10V10m0 0h4m-4 0H7" />
            </svg>
            Accueil
          </Link>
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-blue-600 font-medium">Nos Services</span>
        </nav>

        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Nos Services</h1>
        <p className="text-gray-500 text-sm mb-7">
          {loading
            ? 'Chargement...'
            : `${filteredServices.length} service${filteredServices.length !== 1 ? 's' : ''} disponibles près de chez vous.`
          }
        </p>

        <div className="flex gap-6 items-start">
          <aside className="w-64 shrink-0 hidden xl:block">
            <FiltersSidebar
              categories={categories}
              loading={loading}
              selectedCategories={selectedCategories}
              onToggleCategory={toggleCategory}
              minNote={minNote}
              onMinNoteChange={(val) => { setMinNote(val); setPage(1); }}
              min={min}
              onMinChange={(val) => { setMin(val); setPage(1); }}
              max={max}
              onMaxChange={(val) => { setMax(val); setPage(1); }}
              ville={ville}
              onVilleChange={(val) => { setVille(val); setPage(1); }}
              onClearAll={clearAll}
            />
          </aside>

          <main className="flex-1 min-w-0">
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-5 py-3.5 flex items-center justify-between mb-5">
              <span className="text-gray-700 text-sm font-semibold">
                {loading ? '...' : `${filteredServices.length} résultats trouvés`}
              </span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Trier par :</span>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => { setSort(e.target.value as 'aleatoire' | 'prix_asc' | 'prix_desc'); setPage(1); }}
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 appearance-none pr-7 bg-white outline-none focus:border-blue-400"
                  >
                    <option value="aleatoire">Aléatoire</option>
                    <option value="prix_asc">Prix croissant</option>
                    <option value="prix_desc">Prix décroissant</option>
                  </select>
                  <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                <div className="flex items-center gap-1 border border-gray-200 rounded-lg p-1 bg-gray-50">
                  <button
                    onClick={() => setView('grid')}
                    className={`p-1.5 rounded-md transition-colors ${view === 'grid' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}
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
                    onClick={() => setView('list')}
                    className={`p-1.5 rounded-md transition-colors ${view === 'list' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-gray-600'}`}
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

            {loading ? (
              <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5' : 'flex flex-col gap-4'}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="h-72 animate-pulse rounded-2xl border border-gray-200 bg-white" />
                ))}
              </div>
            ) : paginatedServices.length === 0 ? (
              <div className="rounded-2xl border border-gray-200 bg-white px-6 py-12 text-center text-gray-400 text-sm">
                Aucun service ne correspond à vos critères.
              </div>
            ) : (
              <div className={view === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5' : 'flex flex-col gap-4'}>
                {paginatedServices.map((service) => {
                  const artisan = getArtisanForService(service.category?.name);
                  return (
                    <ArtisanCard
                      key={service.id}
                      id={service.id}
                      name={service.name}
                      cover_image={service.cover_image}
                      description={service.description}
                      base_price={service.base_price}
                      estimated_duration={service.estimated_duration}
                      category={service.category}
                      artisanName={artisan?.name}
                      artisanAvatar={artisan?.avatar}
                      artisanRating={artisan?.rating}
                      artisanReviews={artisan ? Number(artisan.reviews) : undefined}
                      artisanSpecialty={artisan?.specialty}
                    />
                  );
                })}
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