/* eslint-disable @next/next/no-img-element */

import type { PublicArtisan } from "@/types/public-services";
import { Heart, MapPin, Star } from "lucide-react";

interface FavoriteArtisanCardProps {
  artisan: PublicArtisan;
  busy?: boolean;
  onRemove: (artisanId: number) => void | Promise<void>;
  onReserve: (artisan: PublicArtisan) => void;
}

const SPECIALTY_FR: Record<string, string> = {
  plumber:      "Plombier",
  electrician:  "Électricien",
  painter:      "Peintre",
  carpenter:    "Menuisier",
  hvac:         "Climatisation",
  locksmith:    "Serrurier",
  gardener:     "Jardinier",
  mason:        "Maçon",
  cleaner:      "Nettoyage",
  welder:       "Soudeur",
};

function toFrenchSpecialty(specialty?: string): string {
  if (!specialty) return "Artisan";
  const key = specialty.trim().toLowerCase();
  // Direct key match
  if (SPECIALTY_FR[key]) return SPECIALTY_FR[key];
  // Partial match
  for (const [en, fr] of Object.entries(SPECIALTY_FR)) {
    if (key.includes(en)) return fr;
  }
  // Return as-is if no match found (backend may already send French)
  return specialty.trim();
}

function getSpecialtyTheme(specialty?: string) {
  const value = specialty?.toLowerCase().trim() || "";
  if (value.includes("plomb") || value.includes("plumber"))    return "bg-[#eef4ff] text-[#2f63ff] border-[#d7e3ff]";
  if (value.includes("elect"))                                  return "bg-[#fff6df] text-[#b17000] border-[#f4de9b]";
  if (value.includes("peint") || value.includes("paint"))      return "bg-[#f0fff4] text-[#1a7f3c] border-[#b7ebc8]";
  if (value.includes("menuis") || value.includes("carpent"))   return "bg-[#fff1e5] text-[#c56a12] border-[#ffd8b2]";
  if (value.includes("jardin") || value.includes("garden"))    return "bg-[#f0fdf4] text-[#15803d] border-[#bbf7d0]";
  if (value.includes("macon") || value.includes("mason"))      return "bg-[#fdf4ff] text-[#9333ea] border-[#e9d5ff]";
  if (value.includes("climat") || value.includes("hvac"))      return "bg-[#eff6ff] text-[#1d4ed8] border-[#bfdbfe]";
  if (value.includes("serru") || value.includes("lock"))       return "bg-[#fef3c7] text-[#92400e] border-[#fde68a]";
  return                                                               "bg-[#f4f4f5] text-[#52525b] border-[#e4e4e7]";
}

export default function FavoriteArtisanCard({
  artisan,
  busy = false,
  onRemove,
  onReserve,
}: FavoriteArtisanCardProps) {
  const ratingValue =
    typeof artisan.rating === "number" && artisan.rating > 0
      ? artisan.rating.toFixed(1)
      : null;
  const reviewsCount =
    typeof artisan.reviews === "number" && artisan.reviews > 0
      ? artisan.reviews
      : 0;

  const specialty  = toFrenchSpecialty(artisan.specialty);
  const priceLabel =
    artisan.base_price && artisan.base_price > 0
      ? `Dès ${Math.round(artisan.base_price)} TND/h`
      : "Sur Devis";
  const imageSrc = artisan.cover_image?.trim() || artisan.avatar?.trim() || "";
  const location = artisan.location?.trim() || "Tunisie";

  return (
    <article className="group w-full overflow-hidden rounded-4xl border border-[#e8e0d6] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.07)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]">

      {/* Cover image */}
      <div className="relative h-45 overflow-hidden bg-[#f0e6d9]">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={artisan.name}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-[#f6d7b4] via-[#f3e4cc] to-[#ead5b0] text-3xl font-bold text-[#7c4a1b]">
            {artisan.name?.trim()?.slice(0, 1).toUpperCase() || "A"}
          </div>
        )}

        {/* Remove (heart) button */}
        <button
          type="button"
          onClick={() => void onRemove(artisan.id)}
          disabled={busy}
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition-transform ${
            busy ? "cursor-wait opacity-60" : "hover:scale-110"
          }`}
          aria-label="Retirer des favoris"
        >
          <Heart className="h-5 w-5 fill-[#ff6b00] text-[#ff6b00]" />
        </button>
      </div>

      {/* Body */}
      <div className="px-5 pb-5 pt-4">

        {/* Specialty badge + Rating */}
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[12px] font-medium ${getSpecialtyTheme(artisan.specialty)}`}>
            {specialty}
          </span>
          {ratingValue && (
            <div className="flex items-center gap-1 text-[#2e2019]">
              <Star className="h-4 w-4 fill-[#ffc61a] text-[#ffc61a]" />
              <span className="text-[14px] font-semibold">{ratingValue}</span>
              <span className="text-[12px] text-[#9a7a60]">
                ({reviewsCount} avis)
              </span>
            </div>
          )}
        </div>

        {/* Name */}
        <h3 className="mb-1 text-[18px] font-bold leading-tight text-[#1a0e08]">
          {artisan.name}
        </h3>

        {/* Location — from backend (delegation · district) */}
        <div className="mb-4 flex items-center gap-1.5 text-[13px] text-[#9a7a60]">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* Divider */}
        <div className="mb-4 border-t border-[#f0e6dc]" />

        {/* Price + Reserve */}
        <div className="flex items-center justify-between gap-3">
          <div className="text-[14px] font-medium text-[#22150f]">{priceLabel}</div>
          <button
            type="button"
            onClick={() => onReserve(artisan)}
            className="rounded-full bg-[#ff6b00] px-5 py-2 text-[14px] font-semibold text-white transition-colors hover:bg-[#e55f00]"
          >
            Réserver
          </button>
        </div>
      </div>
    </article>
  );
}