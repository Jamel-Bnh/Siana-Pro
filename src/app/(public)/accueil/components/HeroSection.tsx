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

  useEffect(() => {
    let mounted = true;
    apiClient
      .get<ApiListResponse<PublicArtisan>>("/api/public/artisans", { params: { limit: 1 } })
      .then((res) => {
        if (mounted) {
          setTotalArtisans(res.data.total ?? 0);
        }
      })
      .catch(() => {
        if (mounted) {
          setTotalArtisans(0);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  const handleSearch = useCallback(() => {
    const params = new URLSearchParams();
    
    if (location?.trim()) {
      params.set("location", location.trim());
    }

    const queryString = params.toString();
    const url = queryString ? `/artisans?${queryString}` : "/artisans";
    router.push(url);
  }, [location, router]);

  return (
    <section className="relative overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: getStaticBackgroundImage("/accueil/homepage.png"),
        }}
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-[#0f1c3d]/80" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-16 pb-20 lg:pt-20 lg:pb-28 text-center">
        {/* Badge */}
        <span className="inline-block bg-orange-500/20 text-orange-400 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider mb-6 border border-orange-400/30">
          N°1 en Tunisie
        </span>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
          Votre maison entre de
          <br />
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-orange-400 to-orange-500">
              bonnes mains
            </span>
          </span>
        </h1>

        {/* Description */}
        <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto mb-10">
          Trouvez des artisans qualifiés et vérifiés pour tous vos besoins de
          maintenance à domicile en Tunisie. Plomberie, électricité,
          climatisation et plus.
        </p>

        {/* Search Bar */}
        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-xl p-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-2 shadow-2xl">
            {/* Service input */}
            <div className="flex items-center gap-2 flex-1 px-4 py-2">
              <svg
                className="w-5 h-5 text-gray-400 shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Quel service recherchez vous ?"
                value={service}
                onChange={(e) => setService(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                className="w-full text-sm text-gray-700 placeholder:text-gray-400 outline-none bg-transparent focus:outline-none focus-visible:outline-none!"
              />
            </div>

            {/* Divider */}
            <div className="hidden sm:block w-px h-8 bg-gray-200" />

            {/* Location */}
            <div className="flex items-center gap-2 px-4 py-2 min-w-37.5">
              <svg
                className="w-5 h-5 text-blue-600 shrink-0"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z" />
              </svg>
              <Select value={location} onValueChange={setLocation}>
                <SelectTrigger className="w-45">
                  <SelectValue placeholder="Ville" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectItem value="tunis">Tunis</SelectItem>
                    <SelectItem value="sfax">Sfax</SelectItem>
                    <SelectItem value="sousse">Sousse</SelectItem>
                    <SelectItem value="hammamet">Hammamet</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
            </div>

            {/* Search button */}
            <button
              type="button"
              onClick={handleSearch}
              className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-8 py-3 rounded-lg transition-colors whitespace-nowrap"
            >
              Rechercher
            </button>
          </div>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-8 mt-8">
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <svg
              className="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
            </svg>
            Artisans Vérifiés({totalArtisans})
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <svg
              className="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z" />
            </svg>
            Satisfaction Garantie
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <svg
              className="w-5 h-5 text-green-500"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58.55 0 1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41 0-.55-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
            </svg>
            Prix Fixes
          </div>
        </div>
      </div>
    </section>
  );
}
