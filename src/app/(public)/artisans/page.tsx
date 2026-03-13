"use client";

import PageContainer from '@/components/layout/PageContainer';
import ArtisansFooter from './components/ArtisansFooter';
import ArtisansNavBar from './components/ArtisansNavBar';
import { useState } from 'react';
import ArtisanCard from './components/ArtisanCard';
import FiltersSidebar from './components/FiltersSidebar';
import Pagination from './components/Pagination';
import Link from 'next/link';

// --- Mock Data ---
const artisans = [
  {
    id: 1,
    name: 'Ahmed Ben Ali',
    job: 'Électricien',
    location: 'La Marsa',
    rating: 4.9,
    reviews: 124,
    price: 45,
    priceLabel: 'Tarif horaire dès',
    desc: 'Expert en installations électriques résidentielles et dépannage urgent.',
    img: '/Service-P/Electrician.avif',
    available: true,
  },
  {
    id: 2,
    name: 'Karim Gharâi',
    job: 'Plombier',
    location: 'Ariana',
    rating: 4.7,
    reviews: 89,
    price: 50,
    priceLabel: 'Tarif horaire dès',
    desc: "Spécialiste fuites d'eau, débouchage et installation sanitaire. Intervention rapide.",
    img: '/Service-P/Plombier.jpg',
    available: false,
  },
  {
    id: 3,
    name: 'Sami Tounsi',
    job: 'Peintre',
    location: 'Sousse',
    rating: 4.5,
    reviews: 42,
    price: 12,
    priceLabel: 'Tarif m² dès',
    desc: 'Rénovation intérieure et extérieure. Peinture décorative, stucco, et papiers peints.',
    img: '/Service-P/painteur.jpg',
    available: true,
  },
  {
    id: 4,
    name: 'Mehdi Kallel',
    job: 'Climatisation',
    location: 'Tunis',
    rating: 5.0,
    reviews: 210,
    price: 60,
    priceLabel: 'Forfait entretien',
    desc: 'Installation, entretien et réparation de climatiseurs toutes marques.',
    img: '/Service-P/technicien.avif',
    available: false,
  },
  {
    id: 5,
    name: 'Leila Mami',
    job: 'Jardinier',
    location: 'Carthage',
    rating: 4.8,
    reviews: 56,
    price: 35,
    priceLabel: 'Tarif horaire dès',
    desc: "Entretien de jardins, élagage, arrosage automatique et conseils.",
    img: '/Service-P/jardinier.jpg',
    available: true,
  },
  {
    id: 6,
    name: 'Youssef Dridi',
    job: 'Menuisier',
    location: 'Ben Arous',
    rating: 4.6,
    reviews: 34,
    price: 0,
    priceLabel: 'Sur devis',
    desc: 'Fabrication de meubles sur mesure, réparation de portes et fenêtres.',
    img: '/Service-P/bricolage.jpg',
    available: false,
  },
];

export default function ArtisansPage() {
  const [page, setPage] = useState(1);
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [sort, setSort] = useState('recent');

  return (
    <div className="min-h-screen bg-[#f4f6fb] flex flex-col">
      <ArtisansNavBar />

      <PageContainer className="flex-1 py-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 text-sm mb-4">
          <Link href="/" className="flex items-center gap-1 text-gray-500 hover:text-blue-600 transition-colors">
            {/* Home icon */}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7m-9 10V10m0 0h4m-4 0H7" />
            </svg>
            Accueil
          </Link>
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
          <span className="text-blue-600 font-medium">Trouver un artisan</span>
        </nav>

        {/* Page title */}
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1">Nos Artisans Qualifiés</h1>
        <p className="text-gray-500 text-sm mb-7">Plus de 150 professionnels vérifiés disponibles près de chez vous.</p>

        <div className="flex gap-6 items-start">
          {/* Sidebar */}
          <aside className="w-64 shrink-0 hidden xl:block">
            <FiltersSidebar />
          </aside>

          {/* Main content */}
          <main className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm px-5 py-3.5 flex items-center justify-between mb-5">
              <span className="text-gray-700 text-sm font-semibold">
                142 résultats trouvés
              </span>
              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-500">Trier par :</span>
                <div className="relative">
                  <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm text-gray-700 appearance-none pr-7 bg-white outline-none focus:border-blue-400"
                  >
                    <option value="recent">Récemment ajoutés</option>
                    <option value="note">Note</option>
                    <option value="prix">Prix</option>
                  </select>
                  <svg className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
                {/* Grid / List toggle */}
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

            {/* Artisans grid */}
            <div
              className={
                view === 'grid'
                  ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5'
                  : 'flex flex-col gap-4'
              }
            >
              {artisans.map((artisan) => (
                <ArtisanCard key={artisan.id} {...artisan} />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-8">
              <Pagination page={page} setPage={setPage} total={12} />
            </div>
          </main>
        </div>
      </PageContainer>

      <ArtisansFooter />
    </div>
  );
}