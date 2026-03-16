"use client";

import { Suspense } from "react";
import ServicesNavbar from "./ServicesNavbar";
import ServicesHero from "./ServicesHero";
import ServicesCategoryFilters from "./ServicesCategoryFilters";
import ServicesCardsGrid from "./ServicesCardsGrid";
import ServicesCta from "./ServicesCta";
import ServicesFaq from "./ServicesFaq";
import ServicesFooter from "./ServicesFooter";
import { useServicesCatalog } from "../hooks/useServicesCatalog";

function ServicesContent() {
  const {
    loading,
    searchValue,
    setSearchValue,
    selectedCategory,
    selectCategory,
    categoriesToShow,
    filteredCards,
  } = useServicesCatalog();

  return (
    <main className="mx-auto w-full max-w-7xl px-8 pb-16 pt-10">
      <ServicesHero searchValue={searchValue} onSearchChange={setSearchValue} />

      <section className="pt-8">
        <ServicesCategoryFilters
          categories={categoriesToShow}
          selectedCategory={selectedCategory}
          onSelect={selectCategory}
        />
        <ServicesCardsGrid loading={loading} cards={filteredCards} />
      </section>

      <ServicesCta />
      <ServicesFaq />
    </main>
  );
}

export default function ServicesPageClient() {
  return (
    <div className="min-h-screen bg-[#F5F7FB] text-[#111827]">
      <ServicesNavbar />
      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-7xl px-8 pb-16 pt-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 mt-8">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-72 animate-pulse rounded-2xl border border-[#DCE3EE] bg-white"
                />
              ))}
            </div>
          </main>
        }
      >
        <ServicesContent />
      </Suspense>
      <ServicesFooter />
    </div>
  );
}