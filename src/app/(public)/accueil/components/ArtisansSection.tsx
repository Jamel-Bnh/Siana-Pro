"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { MapPin, ShieldCheck, Star } from "lucide-react";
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

const CARD_SPECIALTY_ACCENTS = [
  "text-[#1f4fbf]",
  "text-[#ff7a1a]",
  "text-[#17a34a]",
  "text-[#6366f1]",
];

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

function getCardSpecialtyAccent(index: number) {
  return CARD_SPECIALTY_ACCENTS[index % CARD_SPECIALTY_ACCENTS.length];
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
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 text-center">
          <p className="text-orange-500 text-sm font-semibold tracking-wider uppercase mb-2">
            Qualité Garantie
          </p>
          <h2 className="text-3xl font-bold text-gray-900">
            Nos Artisans les Mieux Notés
          </h2>
          <p className="text-slate-500 text-lg mt-4">
            Découvrez les professionnels qui ont reçu les meilleures évaluations
            de la part de nos clients à Tunis, Sousse et Sfax.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading && resolvedArtisans.length === 0
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`artisan-skeleton-${index}`}
                  className="min-h-119 rounded-[28px] border border-[#e7ebf2] bg-white p-5 shadow-[0_1px_8px_rgba(15,23,42,0.05)] skeleton-alive"
                >
                  <div className="flex items-start justify-between">
                    <div className="h-16 w-16 rounded-full bg-gray-200" />
                    <div className="flex flex-col items-end gap-2">
                      <div className="h-7 w-16 rounded-full bg-gray-200" />
                      <div className="h-4 w-14 rounded-full bg-gray-100" />
                    </div>
                  </div>
                  <div className="mt-8 h-7 w-40 rounded bg-gray-200" />
                  <div className="mt-3 h-5 w-32 rounded bg-gray-100" />
                  <div className="mt-6 h-4 w-40 rounded bg-gray-100" />
                  <div className="mt-10 h-px w-full bg-gray-100" />
                  <div className="mt-6 h-12 w-full rounded-[14px] bg-gray-100" />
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
                const specialtyAccent = getCardSpecialtyAccent(index);
                const isVerified = Boolean(artisan.identity_verified || artisan.insurance_verified);
                return (
                  <div
                    key={artisan.id}
                    className="flex min-h-119 flex-col rounded-[28px] border border-[#e7ebf2] bg-white p-5 shadow-[0_1px_8px_rgba(15,23,42,0.05)] transition-shadow hover:shadow-[0_10px_25px_rgba(15,23,42,0.08)]"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="relative">
                        {artisan.avatar ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={artisan.avatar}
                            alt={artisan.name}
                            className="h-16 w-16 rounded-full object-cover border-[3px] border-white shadow-[0_2px_10px_rgba(15,23,42,0.12)]"
                            loading="lazy"
                          />
                        ) : (
                          <div
                            className={`h-16 w-16 rounded-full ${avatarColor} flex items-center justify-center text-lg font-bold text-white shadow-[0_2px_10px_rgba(15,23,42,0.12)]`}
                          >
                            {initials}
                          </div>
                        )}

                        {isVerified ? (
                          <span className="absolute -bottom-1 left-8 inline-flex items-center gap-1 rounded-full bg-[#22c55e] px-2.5 py-1 text-[11px] font-bold text-white shadow-[0_2px_8px_rgba(34,197,94,0.35)]">
                            <ShieldCheck className="h-3 w-3 fill-current" />
                            B3
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-col items-end pt-1">
                        <div className="inline-flex items-center gap-1 rounded-full bg-[#fff8e6] px-3 py-1.5 text-[15px] font-bold text-[#111827]">
                          <StarIcon className="h-4 w-4 text-[#f5b70a]" />
                          {ratingLabel}
                        </div>
                        <span className="mt-2 text-[16px] text-[#4c6ca8]">
                          {reviewsLabel}
                        </span>
                      </div>
                    </div>

                    <h3 className="mt-10 text-[21px] font-bold leading-tight text-[#111827]">
                      {artisan.name}
                    </h3>
                    <p className={`mt-2 text-[18px] font-medium ${specialtyAccent}`}>
                      {specialty}
                    </p>

                    {artisan.location ? (
                      <div className="mt-5 flex items-center gap-2 text-[14px] text-[#6b7da6]">
                        <MapPin className="h-4 w-4 fill-[#1f4fbf] text-[#1f4fbf]" />
                        <span>{artisan.location}</span>
                      </div>
                    ) : null}

                    <div className="mt-8 border-t border-[#edf1f6]" />

                    <Link
                      href={`/artisans/${artisan.id}`}
                      className="mt-6 inline-flex h-14 items-center justify-center rounded-[14px] border border-[#e5e7eb] bg-[#f8fafc] text-[16px] font-semibold text-[#101828] shadow-[0_1px_4px_rgba(15,23,42,0.06)] transition-colors hover:bg-[#eef2f7]"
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
