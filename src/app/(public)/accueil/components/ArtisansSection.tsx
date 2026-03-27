"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/lib/api-client";
import { redirectToLoginWithReturn, isFavoriteAuthError, setArtisanFavorite } from "@/lib/favorite-artisans";
import type { PublicArtisan } from "@/types/public-services";

type ApiListResponse<T> = {
  status: string;
  data: T[];
};

const AVATAR_COLORS = [
  "bg-amber-700",
  "bg-emerald-700",
  "bg-rose-700",
  "bg-indigo-700",
  "bg-blue-700",
  "bg-teal-700",
];

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function getInitials(name: string) {
  const trimmed = name.trim();
  if (!trimmed) return "";
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

function getAvatarColor(name: string) {
  const index = hashString(name) % AVATAR_COLORS.length;
  return AVATAR_COLORS[index];
}

async function fetchTopArtisans(): Promise<PublicArtisan[]> {
  const res = await apiClient.get<ApiListResponse<PublicArtisan>>(
    "/api/public/artisans/top",
    { params: { limit: 4 } },
  );
  const { data, status } = res.data;
  return status === "success" && Array.isArray(data) ? data : [];
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className || "w-3.5 h-3.5"}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}

export default function ArtisansSection() {
  const { data: artisans = [], isLoading } = useQuery({
    queryKey: ["public", "artisans", "top"],
    queryFn: fetchTopArtisans,
    staleTime: 5 * 60 * 1000,
  });

  const [favoriteOverrides, setFavoriteOverrides] = useState<Record<number, boolean>>({});
  const [favoriteBusy, setFavoriteBusy] = useState<Record<number, boolean>>({});

  const resolvedArtisans = useMemo(() => {
    return artisans.map((artisan) => ({
      ...artisan,
      is_favorite: favoriteOverrides[artisan.id] ?? Boolean(artisan.is_favorite),
    }));
  }, [artisans, favoriteOverrides]);

  async function handleToggleFavorite(artisanId: number, nextValue: boolean) {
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
  }

  return (
    <section className="py-16 lg:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-2">
            Qualite Garantie
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {isLoading && resolvedArtisans.length === 0
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`artisan-skeleton-${index}`}
                  className="bg-white rounded-2xl border border-gray-100 p-6 animate-pulse"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 rounded-full bg-gray-200" />
                    <div className="flex flex-col items-end gap-2">
                      <div className="h-5 w-12 bg-gray-200 rounded-full" />
                      <div className="h-3 w-16 bg-gray-100 rounded-full" />
                    </div>
                  </div>
                  <div className="h-4 w-32 bg-gray-200 rounded mb-2" />
                  <div className="h-3 w-24 bg-gray-100 rounded" />
                  <div className="h-3 w-20 bg-gray-100 rounded mt-4" />
                  <div className="h-9 w-full bg-gray-100 rounded-lg mt-5" />
                </div>
              ))
            : resolvedArtisans.map((artisan) => {
                const initials = getInitials(artisan.name);
                const ratingLabel = artisan.rating !== undefined ? artisan.rating.toFixed(1) : "N/A";
                const reviewsLabel = `${artisan.reviews} avis`;
                const specialty = artisan.specialty?.trim() || "Services varies";
                const avatarColor = getAvatarColor(artisan.name);
                const isFavorite = Boolean(artisan.is_favorite);
                return (
                  <div
                    key={artisan.id}
                    className="relative bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => void handleToggleFavorite(artisan.id, !isFavorite)}
                      disabled={Boolean(favoriteBusy[artisan.id])}
                      className={`absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-orange-100 bg-white shadow-sm ${
                        favoriteBusy[artisan.id] ? "cursor-wait opacity-70" : "hover:scale-105"
                      } transition-transform`}
                      aria-label={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
                    >
                      <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? "#ff6b00" : "none"} stroke={isFavorite ? "#ff6b00" : "#94A3B8"} strokeWidth="1.8" aria-hidden="true">
                        <path d="M12 20.25l-1.45-1.32C5.4 14.26 2 11.17 2 7.36 2 4.28 4.42 2 7.5 2c1.74 0 3.41.81 4.5 2.09C13.09 2.81 14.76 2 16.5 2 19.58 2 22 4.28 22 7.36c0 3.81-3.4 6.9-8.55 11.58L12 20.25z" />
                      </svg>
                    </button>

                    <div className="flex items-start justify-between mb-4">
                      {artisan.avatar ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={artisan.avatar}
                          alt={artisan.name}
                          className="w-14 h-14 rounded-full object-cover border border-gray-100"
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className={`w-14 h-14 rounded-full ${avatarColor} flex items-center justify-center text-white font-bold text-lg shrink-0`}
                        >
                          {initials}
                        </div>
                      )}
                      <div className="flex flex-col items-end">
                        <div className="flex items-center gap-1 bg-yellow-50 text-yellow-600 text-xs font-bold px-2.5 py-1 rounded-full">
                          <StarIcon className="w-3.5 h-3.5 text-yellow-400" />
                          {ratingLabel}
                        </div>
                        <span className="text-gray-400 text-xs mt-1">
                          {reviewsLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-bold text-gray-900 text-base">
                      {artisan.name}
                    </h3>
                    <p className="text-gray-500 text-sm mt-0.5">{specialty}</p>

                    {artisan.location ? (
                      <div className="flex items-center gap-1 mt-3 text-gray-400 text-xs">
                        <svg
                          className="w-3.5 h-3.5"
                          fill="#00438C"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z" />
                        </svg>
                        {artisan.location}
                      </div>
                    ) : null}

                    <Link
                      href="/artisans"
                      className="block mt-5 text-center text-gray-900 text-sm font-semibold border border-gray-200 rounded-lg py-2.5 hover:bg-gray-50 hover:border-gray-300 transition-all shadow-sm"
                    >
                      Voir Profil
                    </Link>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}
