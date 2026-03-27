"use client";

import Navbar from "@/components/navigation/Navbar";
import ServicesHero from "./ServicesHero";
import ServicesCategoryFilters from "./ServicesCategoryFilters";
import ServicesCardsGrid from "./ServicesCardsGrid";
import ServicesCta from "./ServicesCta";
import ServicesFaq from "./ServicesFaq";
import ServicesFooter from "./ServicesFooter";
import { useServicesCatalog } from "../hooks/useServicesCatalog";

export default function ServicesPageClient() {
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
    <div className="min-h-screen bg-[#F5F7FB] text-[#111827]">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-8 pb-16 pt-10">
        <ServicesHero
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />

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

      <ServicesFooter />
    </div>
  );
}
