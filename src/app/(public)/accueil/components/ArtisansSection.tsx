"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { BadgeCheck, MapPin } from "lucide-react";
import { apiClient } from "@/lib/api-client";
import type { PublicArtisan } from "@/types/public-services";
import Image from "next/image";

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
      className={className || "h-3.5 w-3.5"}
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
    <section className="border-t border-[#F3F4F6] bg-[#F8F9FC] py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mx-auto flex max-w-300 flex-col items-center gap-2 text-center">
          <p className="text-[14px] font-bold uppercase tracking-[0.7px] text-[#FF6B00]">
            Qualité Garantie
          </p>
          <h2 className="text-[36px] font-bold leading-10 text-[#0D121B]">
            Nos Artisans les Mieux Notés
          </h2>
          <p className="max-w-2xl pt-2 text-[16px] leading-6 text-[#4C669A]">
            Découvrez les professionnels qui ont reçu les meilleures évaluations
            de la part de nos clients à Tunis, Sousse et Sfax.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {isLoading && resolvedArtisans.length === 0
            ? Array.from({ length: 4 }).map((_, index) => (
                <div
                  key={`artisan-skeleton-${index}`}
                  className="mx-auto min-h-67.75 w-full max-w-70.5 rounded-2xl border border-[#F3F4F6] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] skeleton-alive"
                >
                  <div className="relative h-full px-5.25 py-5.25">
                    <div className="flex items-start justify-between">
                      <div className="h-16 w-16 rounded-full border-2 border-white bg-gray-200 shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]" />
                      <div className="flex flex-col items-end gap-2">
                        <div className="h-6 w-14 rounded-lg bg-gray-200" />
                        <div className="h-4 w-12 rounded bg-gray-100" />
                      </div>
                    </div>
                    <div className="mt-9 h-7 w-32 rounded bg-gray-200" />
                    <div className="mt-2 h-5 w-28 rounded bg-gray-100" />
                    <div className="mt-5 flex items-center gap-2">
                      <div className="h-3.5 w-3.5 rounded-full bg-gray-100" />
                      <div className="h-4 w-24 rounded bg-gray-100" />
                    </div>
                    <div className="mt-7 border-t border-[#F3F4F6] pt-4">
                      <div className="h-9 w-full rounded-lg bg-gray-100" />
                    </div>
                  </div>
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
                const isVerified = Boolean(
                  artisan.identity_verified || artisan.insurance_verified,
                );

                return (
                  <div
                    key={artisan.id}
                    className="mx-auto flex min-h-67.75 w-full max-w-70.5 flex-col rounded-2xl border border-[#F3F4F6] bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_10px_25px_rgba(15,23,42,0.08)]"
                  >
                    <div className="relative h-full px-5.25 py-5.25">
                      <div className="flex items-start justify-between gap-3">
                        <div className="relative h-16 w-16 shrink-0">
                          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-white shadow-[0px_4px_6px_-1px_rgba(0,0,0,0.1),0px_2px_4px_-2px_rgba(0,0,0,0.1)]">
                            {artisan.avatar ? (
                              <Image
                                src={artisan.avatar}
                                alt={artisan.name}
                                fill
                                sizes="64px"
                                className="object-cover"
                              />
                            ) : (
                              <div
                                className={`flex h-full w-full items-center justify-center ${avatarColor} text-lg font-bold text-white`}
                              >
                                {initials}
                              </div>
                            )}
                          </div>
                          {isVerified && (
                            <div className="absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow ring-1 ring-[#E5E7EB]">
                              <BadgeCheck className="h-3.5 w-3.5 text-[#22c55e]" />
                            </div>
                          )}
                        </div>
                        <div className="flex flex-col items-end">
                          <div className="inline-flex h-6 items-center gap-1 rounded-lg bg-[rgba(250,204,21,0.1)] px-2 py-1 text-[12px] font-bold leading-4 text-[#0D121B]">
                            <StarIcon className="h-2.75 w-2.75 text-[#FACC15]" />
                            {ratingLabel}
                          </div>
                          <span className="mt-1.5 text-[12px] font-normal leading-4 text-[#4C669A]">
                            {reviewsLabel}
                          </span>
                        </div>
                      </div>

                      <h3 className="mt-8.5 text-[18px] font-bold leading-7 text-[#0D121B]">
                        {artisan.name}
                      </h3>
                      <p
                        className={`mt-0.5 text-[14px] font-medium leading-5 ${specialtyAccent}`}
                      >
                        {specialty}
                      </p>

                      {artisan.location ? (
                        <div className="mt-4 flex items-center gap-2 text-[12px] font-normal leading-4 text-[#4C669A]">
                          <MapPin className="h-2.75 w-2.75 fill-[#4C669A] text-[#4C669A]" />
                          <span>{artisan.location}</span>
                        </div>
                      ) : null}

                      <div className="mt-7 border-t border-[#F3F4F6] pt-4">
                        <Link
                          href={`/artisans/${artisan.id}`}
                          className="inline-flex h-9 w-full items-center justify-center rounded-lg bg-[#F9FAFB] text-[14px] font-bold leading-5 text-[#0D121B] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#f3f4f6]"
                        >
                          Voir Profil
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>
    </section>
  );
}
