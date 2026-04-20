"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin } from "lucide-react";
import { apiClient } from "@/lib/api-client";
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

const SPECIALTY_ACCENTS = [
  "text-[#1f4fbf]",
  "text-[#ff7a1a]",
  "text-[#17a34a]",
  "text-[#7c3aed]",
  "text-[#0f766e]",
  "text-[#6366f1]",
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

function getSpecialtyAccent(index: number) {
  return SPECIALTY_ACCENTS[index % SPECIALTY_ACCENTS.length];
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

  const resolvedArtisans = useMemo(() => artisans, [artisans]);

  return (
    <section className="bg-[#f7f8fc] py-14 lg:py-18">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="text-center mb-12">
          <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-2">
            Qualité Garantie
          </p>
          <h2 className="text-3xl font-bold text-gray-900">
            Nos Artisans les Mieux Notés
          </h2>
          <p className="text-slate-500 text-lg mt-4">
            Découvrez les professionnels qui ont reçu les meilleures évaluations
            de la part de nos <br></br> clients à Tunis, Sousse et Sfax.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading && resolvedArtisans.length === 0
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`artisan-skeleton-${index}`}
                  className="min-h-80 rounded-[24px] border border-[#e9edf4] bg-white p-5 shadow-[0_1px_8px_rgba(15,23,42,0.05)] skeleton-alive"
                >
                  <div className="flex items-start justify-between">
                    <div className="h-14 w-14 rounded-full bg-gray-200" />
                    <div className="flex flex-col items-end gap-2">
                      <div className="h-5 w-12 bg-gray-200 rounded-full" />
                      <div className="h-3 w-16 bg-gray-100 rounded-full" />
                    </div>
                  </div>
                  <div className="mt-5 h-5 w-32 rounded bg-gray-200" />
                  <div className="mt-2 h-4 w-24 rounded bg-gray-100" />
                  <div className="mt-4 h-3 w-28 rounded bg-gray-100" />
                  <div className="mt-6 h-px w-full bg-gray-100" />
                  <div className="mt-4 h-12 w-full rounded-xl bg-gray-100" />
                </div>
              ))
            : resolvedArtisans.map((artisan, index) => {
                const initials = getInitials(artisan.name);
                const ratingLabel =
                  artisan.rating !== undefined
                    ? artisan.rating.toFixed(1)
                    : "N/A";
                const reviewsLabel = `${artisan.reviews} avis`;
                const specialty = artisan.specialty?.trim() || "Artisan";
                const avatarColor = getAvatarColor(artisan.name);
                const specialtyAccent = getSpecialtyAccent(index);
                const isVerified = Boolean(artisan.identity_verified || artisan.insurance_verified);
                return (
                  <div
                    key={artisan.id}
                    className="flex min-h-80 flex-col rounded-[24px] border border-[#e9edf4] bg-white p-5 shadow-[0_1px_8px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_10px_25px_rgba(15,23,42,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="relative">
                        {artisan.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={artisan.avatar}
                            alt={artisan.name}
                            className="h-14 w-14 rounded-full object-cover border border-white shadow-[0_1px_6px_rgba(15,23,42,0.12)]"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            className={`h-14 w-14 rounded-full ${avatarColor} flex items-center justify-center text-lg font-bold text-white shadow-[0_1px_6px_rgba(15,23,42,0.12)]`}
                          >
                            {initials}
                          </div>
                        )}

                        {isVerified ? (
                          <span className="absolute -bottom-1 left-8 inline-flex items-center gap-1 rounded-full bg-[#17c964] px-2.5 py-0.5 text-[10px] font-bold text-white shadow-[0_2px_8px_rgba(23,201,100,0.35)]">
                            B3
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-col items-end pt-1">
                        <div className="inline-flex items-center gap-1 rounded-full bg-[#fff8e6] px-2.5 py-1 text-xs font-bold text-[#1f2937]">
                          <StarIcon className="h-3.5 w-3.5 text-[#f5b70a]" />
                          {ratingLabel}
                        </div>
                        <span className="mt-1 text-xs text-[#4c6ca8]">
                          {reviewsLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-5 text-[20px] font-bold leading-tight text-[#111827]">
                      {artisan.name}
                    </h3>
                    <p className={`mt-1 text-[15px] font-medium ${specialtyAccent}`}>
                      {specialty}
                    </p>

                    {artisan.location ? (
                      <div className="mt-3 flex items-center gap-1.5 text-[13px] text-[#6b7da6]">
                        <MapPin className="h-3.5 w-3.5 fill-[#1f4fbf] text-[#1f4fbf]" />
                        <span>{artisan.location}</span>
                      </div>
                    ) : null}

                    <div className="mt-6 border-t border-[#edf1f6]" />

                    <Link
                      href={`/artisans/${artisan.id}`}
                      className="mt-4 inline-flex h-12 items-center justify-center rounded-[14px] border border-[#e4e7ec] bg-[#f8fafc] text-[15px] font-semibold text-[#101828] transition-colors hover:bg-[#eef2f7]"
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
