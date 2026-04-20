"use client";

import { useCallback, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { getStaticBackgroundImage } from "@/lib/cloudinary-static-assets";
import { apiClient } from "@/lib/api-client";
import type { ApiListResponse, PublicArtisan } from "@/types/public-services";

export default function HeroSection() {
  const router = useRouter();
  const [service, setService] = useState("");
  const [location, setLocation] = useState("tunis");
  const [totalArtisans, setTotalArtisans] = useState(0);

  // Fetch total artisans
  useEffect(() => {
    let mounted = true;
    apiClient
      .get<ApiListResponse<PublicArtisan>>("/api/public/artisans", { params: { limit: 1 } })
      .then((res) => {
        if (mounted) setTotalArtisans(res.data.total ?? 0);
      })
      .catch(() => {
        if (mounted) setTotalArtisans(0);
      });

    return () => { mounted = false; };
  }, []);

  const handleSearch = useCallback(() => {
    const params = new URLSearchParams();

    // Add service (search query) if user typed something
    if (service?.trim()) {
      params.set("q", service.trim());        // 'q' is common for search term
    }

    // Add location if it's not empty
    if (location?.trim()) {
      params.set("location", location.trim());
    }

    const queryString = params.toString();
    const url = queryString ? `/artisans?${queryString}` : "/artisans";

    router.push(url);
  }, [service, location, router]);

  // Allow pressing Enter in the service input
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background & Overlay (unchanged) */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: getStaticBackgroundImage("/accueil/homepage.png") }}
      />
      <div className="absolute inset-0 bg-[#0f1c3d]/80" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20 lg:pt-20 lg:pb-28 text-center">
        {/* Badge, Title, Description unchanged... */}

        {/* ==================== IMPROVED SEARCH BAR ==================== */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-2xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-2xl border border-gray-100">
            
            {/* Service Search Input */}
            <div className="flex items-center gap-3 flex-1 px-5 py-4">
              <svg className="w-5 h-5 text-gray-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Quel service recherchez-vous ? (plomberie, électricité...)"
                value={service}
                onChange={(e) => setService(e.target.value)}
                onKeyDown={handleKeyDown}
                className="flex-1 bg-transparent text-gray-700 placeholder:text-gray-400 text-base outline-none"
              />
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-10 bg-gray-200 self-center" />

            {/* Location Selector */}
            <div className="flex items-center gap-3 px-5 py-4 min-w-45">
              <svg className="w-5 h-5 text-blue-600 shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
              </svg>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="w-full border-0 bg-transparent p-0 focus:ring-0 text-base">
                  <SelectValue placeholder="Choisir une ville" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="tunis">Tunis</SelectItem>
                    <SelectItem value="sfax">Sfax</SelectItem>
                    <SelectItem value="sousse">Sousse</SelectItem>
                    <SelectItem value="hammamet">Hammamet</SelectItem>
                    {/* Add more cities as needed */}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Search Button */}
            <button
              type="button"
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold px-10 py-4 rounded-xl transition-all duration-200 flex items-center gap-2 text-base"
            >
              <span>Rechercher</span>
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* Trust badges unchanged */}
      </div>
    </section>
  );
}